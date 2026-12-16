import type { Video } from "@/content/types";

/**
 * Latest uploads from a YouTube channel via its public RSS feed: free, no API key, no quota.
 * Accepts any channel link (…/channel/UC…, …/@handle, …/c/name); handles are resolved once
 * from the channel page. Returns null on any failure so the caller can fall back.
 */
const get = (url: string) => fetch(url, { signal: AbortSignal.timeout(8000), next: { revalidate: 3600 }, headers: { "accept-language": "en" } });

async function channelId(link: string): Promise<string | null> {
  const direct = link.match(/\/channel\/(UC[\w-]{22})/)?.[1];
  if (direct) return direct;
  const res = await get(link);
  if (!res.ok) return null;
  const html = await res.text();
  return html.match(/"(?:externalId|channelId)":"(UC[\w-]{22})"/)?.[1] ?? html.match(/channel_id=(UC[\w-]{22})/)?.[1] ?? null;
}

const decode = (s: string) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

export async function channelVideos(link: string): Promise<Video[] | null> {
  try {
    const id = await channelId(link);
    if (!id) throw new Error("channel id not found");
    const res = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`);
    if (!res.ok) throw new Error(`feed HTTP ${res.status}`);
    const xml = await res.text();
    const list = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, e]) => {
      const youtubeId = e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
      const title = e.match(/<title>([\s\S]*?)<\/title>/)?.[1];
      // The feed links Shorts as /shorts/ID, so those can be filtered as short clips.
      const kind = /href="[^"]*\/shorts\//.test(e) ? ("short" as const) : undefined;
      return youtubeId && title ? [{ youtubeId, title: { hi: decode(title) }, kind }] : [];
    });
    return list.length ? list : null;
  } catch (err) {
    console.warn("[youtube] channel feed unavailable:", (err as Error).message);
    return null;
  }
}
