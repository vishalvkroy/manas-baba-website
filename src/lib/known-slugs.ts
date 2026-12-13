import { archive } from "@/content/archive";
import { events, kathas, states } from "@/content/data";
import { guides } from "@/content/guides";
import { posts } from "@/content/blog";
import { SANITY } from "./sanity";

/**
 * Which dynamic URLs exist, checked in the proxy before rendering. With streamed rendering a page
 * that calls notFound() has often already sent "200", so unknown slugs are answered with a real 404
 * here (audit H1). Event slugs come from Sanity, cached in memory for five minutes.
 */
const perDistrict = new Map<string, number>();
for (const a of archive) if (a.district) perDistrict.set(`${a.state}/${a.district.slug}`, (perDistrict.get(`${a.state}/${a.district.slug}`) ?? 0) + 1);
const districts = new Set([...perDistrict].filter(([, n]) => n >= 2).map(([key]) => key));
const fixed = {
  guide: new Set(guides.map((g) => g.slug)),
  blog: new Set(posts.map((p) => p.slug)),
  katha: new Set(kathas.map((k) => k.slug)),
  state: new Set(states.map((s) => s.slug)),
};

const archiveSlugs = new Set(archive.map((a) => a.slug));

let eventCache: { at: number; slugs: Set<string> } | null = null;
async function eventSlugs(): Promise<Set<string> | null> {
  if (eventCache && Date.now() - eventCache.at < 300_000) return eventCache.slugs;
  try {
    const q = encodeURIComponent(`*[_type == "event" && defined(slug.current) && hidden != true].slug.current`);
    const res = await fetch(`https://${SANITY.projectId}.apicdn.sanity.io/v${SANITY.apiVersion}/data/query/${SANITY.dataset}?query=${q}&perspective=published`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    const list = ((await res.json()) as { result: string[] }).result;
    // Same rule as the site: Sanity events when there are any, otherwise the built-in ones.
    eventCache = { at: Date.now(), slugs: new Set([...(list.length ? list : events.map((e) => e.slug)), ...archive.map((a) => a.slug)]) };
    return eventCache.slugs;
  } catch {
    return null; // Unknown: let the page decide rather than 404 a real event.
  }
}

/** False only when the path is certainly not a page. `path` has no locale prefix. */
export async function exists(path: string): Promise<boolean> {
  const seg = path.split("/").filter(Boolean);
  if (seg[0] === "guide" && seg.length === 2) return fixed.guide.has(seg[1]);
  if (seg[0] === "blog" && seg.length === 2) return fixed.blog.has(seg[1]);
  if (seg[0] === "katha-abroad" && seg.length > 1) return false;
  if (seg[0] === "katha" && seg.length === 2) return fixed.katha.has(seg[1]);
  if (seg[0] === "events" && seg[1] === "state") {
    if (seg.length === 3) return fixed.state.has(seg[2]);
    if (seg.length === 4) return districts.has(`${seg[2]}/${seg[3]}`);
  }
  if (seg[0] === "events" && seg.length === 2) return archiveSlugs.has(seg[1]) || ((await eventSlugs())?.has(seg[1]) ?? true);
  return true;
}
