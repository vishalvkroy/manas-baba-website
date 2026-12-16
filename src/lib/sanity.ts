import type { StaticImageData } from "next/image";
import type { L10n } from "@/i18n/config";
import type { KathaEvent, Message, Profile, Promo, PromoPlace, Scripture, Teaching, Video, VideoKind } from "@/content/types";
import type { Photo } from "@/content/photos";

/**
 * Reads published content from Sanity (Studio: https://manas-baba.sanity.studio).
 * The dataset is public, so no token is needed; plain fetch keeps the client bundle and
 * dependency list unchanged. Every reader returns null on any failure so the site falls
 * back to the built-in content instead of breaking.
 */
export const SANITY = { projectId: "19qpshhp", dataset: "production", apiVersion: "2025-02-19" } as const;
/** Every Sanity read carries this tag; an admin save expires it so pages re-render with the change. */
export const CMS_TAG = "cms";
const ENDPOINT = `https://${SANITY.projectId}.apicdn.sanity.io/v${SANITY.apiVersion}/data/query/${SANITY.dataset}`;

async function query<T>(groq: string): Promise<T | null> {
  try {
    const url = `${ENDPOINT}?query=${encodeURIComponent(groq)}&perspective=published`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000), next: { revalidate: 3600, tags: [CMS_TAG] } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return ((await res.json()) as { result: T }).result;
  } catch (err) {
    console.warn("[sanity] falling back to built-in content:", (err as Error).message);
    return null;
  }
}

type Str = string | null | undefined;
const l = (hi: Str, en?: Str): L10n => ({ hi: hi ?? "", ...(en ? { en } : {}) });
const opt = (hi: Str, en?: Str) => (hi ? l(hi, en) : undefined);

type RawImage = { url: string; w: number; h: number; lqip?: string } | null;
// A neutral 1px placeholder when an asset has no LQIP, so placeholder="blur" stays valid everywhere.
const GREY = "data:image/gif;base64,R0lGODlhAQABAIAAAOzVtQAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";
const img = (r: RawImage): StaticImageData | undefined =>
  r?.url ? { src: r.url, width: r.w, height: r.h, blurDataURL: r.lqip ?? GREY } : undefined;
const IMG = `"url": asset->url, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height, "lqip": asset->metadata.lqip`;

type RawEvent = {
  slug: string; katha: string; state: string; featured?: boolean; featureFrom?: string; featureUntil?: string; start: string; end: string;
  startTime?: string; contact?: string; liveUrl?: string; travelHi?: string; travelEn?: string;
  titleHi: string; titleEn?: string; cityHi: string; cityEn?: string; venueHi: string; venueEn?: string;
  timeHi: string; timeEn?: string; summaryHi?: string; summaryEn?: string; organiserHi?: string; organiserEn?: string;
  poster: (RawImage & { altHi?: string; altEn?: string }) | null;
  programme?: { whatHi: string; whatEn?: string; whenHi?: string; whenEn?: string; on?: string; at?: string }[] | null;
  guests?: { nameHi: string; nameEn?: string; roleHi?: string; roleEn?: string }[] | null;
};

export async function sanityEvents(): Promise<KathaEvent[] | null> {
  const rows = await query<RawEvent[]>(`*[_type == "event" && defined(slug.current) && defined(start) && defined(end) && hidden != true] | order(start asc) {
    "slug": slug.current, katha, state, featured, featureFrom, featureUntil, start, end, startTime, contact, liveUrl,
    titleHi, titleEn, cityHi, cityEn, venueHi, venueEn, timeHi, timeEn, summaryHi, summaryEn, organiserHi, organiserEn, travelHi, travelEn,
    "poster": poster{altHi, altEn, ${IMG}},
    programme[]{whatHi, whatEn, whenHi, whenEn, on, at},
    guests[]{nameHi, nameEn, roleHi, roleEn}
  }`);
  if (!rows) return null; // Sanity unreachable: use built-in events. Reachable but empty means no events.
  return rows.map((e) => {
    const poster = img(e.poster);
    return {
      slug: e.slug, katha: e.katha, state: e.state, featured: !!e.featured, featureFrom: e.featureFrom, featureUntil: e.featureUntil, start: e.start, end: e.end,
      startTime: e.startTime, liveUrl: e.liveUrl,
      contact: e.contact ? `91${e.contact}` : undefined,
      title: l(e.titleHi, e.titleEn), city: l(e.cityHi, e.cityEn), venue: l(e.venueHi, e.venueEn), time: l(e.timeHi, e.timeEn),
      summary: opt(e.summaryHi, e.summaryEn), organiser: opt(e.organiserHi, e.organiserEn), travel: opt(e.travelHi, e.travelEn),
      poster: poster && { src: poster, alt: l(e.poster?.altHi ?? e.titleHi, e.poster?.altEn ?? e.titleEn) },
      programme: e.programme?.length
        ? e.programme.map((p) => ({ what: l(p.whatHi, p.whatEn), when: l(p.whenHi ?? p.at ?? p.on, p.whenEn), on: p.on, at: p.at }))
        : undefined,
      guests: e.guests?.length ? e.guests.map((g) => ({ name: l(g.nameHi, g.nameEn), role: l(g.roleHi, g.roleEn) })) : undefined,
    };
  });
}

export async function sanityGallery(): Promise<Photo[] | null> {
  const rows = await query<{ altHi: string; altEn?: string; kind?: Photo["kind"]; image: RawImage; eventSlug?: string }[]>(
    `*[_type == "photo" && defined(image.asset) && hidden != true] | order(coalesce(order, 9999) asc, _createdAt desc) {altHi, altEn, kind, "image": image{${IMG}}, "eventSlug": event->slug.current}`,
  );
  if (!rows?.length) return null;
  return rows.flatMap((r) => {
    const src = img(r.image);
    return src ? [{ src, alt: l(r.altHi, r.altEn), kind: r.kind ?? "katha", eventSlug: r.eventSlug }] : [];
  });
}

/** "https://youtu.be/ID", ".../watch?v=ID", ".../shorts/ID", ".../live/ID" → "ID". */
const youtubeId = (url: string) => url.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|live|embed)\/)([\w-]{11})/)?.[1] ?? "";

export async function sanityVideos(): Promise<Video[] | null> {
  const rows = await query<{ titleHi: string; titleEn?: string; youtubeUrl: string; katha?: string; eventSlug?: string; kind?: VideoKind }[]>(
    `*[_type == "video" && defined(youtubeUrl) && hidden != true] | order(coalesce(order, 9999) asc, _createdAt desc) {titleHi, titleEn, youtubeUrl, katha, kind, "eventSlug": event->slug.current}`,
  );
  const list = rows?.map((v) => ({
    youtubeId: youtubeId(v.youtubeUrl), title: l(v.titleHi, v.titleEn), katha: v.katha, eventSlug: v.eventSlug,
    kind: v.kind ?? (/\/shorts\//.test(v.youtubeUrl) ? "short" as const : undefined),
  })).filter((v) => v.youtubeId);
  return list?.length ? list : null;
}

type RawSettings = {
  phone?: string; whatsapp?: string; email?: string; addressHi?: string; addressEn?: string;
  upi?: string; upiName?: string; youtube?: string; facebook?: string; instagram?: string;
  liveNowUrl?: string; liveNowTitle?: string; liveNowUntil?: string;
};

/** Contact details edited in the Studio, layered over the built-in profile. */
export async function sanitySettings(): Promise<Partial<Profile> | null> {
  const s = await query<RawSettings | null>(`*[_type == "settings"] | order(_updatedAt desc)[0]`);
  if (!s?.phone) return null;
  return {
    phone: `+91${s.phone}`,
    whatsapp: `91${s.whatsapp || s.phone}`,
    email: s.email || undefined,
    upi: s.upi || undefined,
    upiName: s.upiName || undefined,
    ...(s.addressHi && { address: l(s.addressHi, s.addressEn) }),
    social: { youtube: s.youtube, facebook: s.facebook, instagram: s.instagram },
    ...(s.liveNowUrl && s.liveNowUntil && { liveNow: { url: s.liveNowUrl, title: s.liveNowTitle || "", until: s.liveNowUntil } }),
  };
}

type RawPromo = {
  _id: string; titleHi: string; titleEn?: string; textHi?: string; textEn?: string; image: RawImage;
  eventSlug?: string; link?: string; placement?: PromoPlace[]; showFrom?: string; showUntil?: string; priority?: number;
};

/** Every switched-on banner; scheduling is applied by the caller so the cached list stays reusable. */
export async function sanityPromos(): Promise<Promo[] | null> {
  const rows = await query<RawPromo[]>(`*[_type == "promo" && active != false && count(placement) > 0] {
    _id, titleHi, titleEn, textHi, textEn, "image": image{${IMG}}, "eventSlug": event->slug.current,
    link, placement, showFrom, showUntil, priority
  }`);
  return rows?.map((r) => ({
    id: r._id, title: l(r.titleHi, r.titleEn), text: opt(r.textHi, r.textEn), image: img(r.image),
    eventSlug: r.eventSlug, link: r.link, placement: r.placement ?? [],
    showFrom: r.showFrom, showUntil: r.showUntil, priority: r.priority ?? 0,
  })) ?? null;
}

type RawMessage = {
  _id: string; titleHi: string; titleEn?: string; textHi?: string; textEn?: string; videoUrl?: string;
  youtubeUrl?: string; cover: RawImage; eventSlug?: string; date: string; pinHome?: boolean; showUntil?: string;
};

/** Messages newest first; a message needs a video, a YouTube link or some text to be shown. */
export async function sanityMessages(): Promise<Message[] | null> {
  const rows = await query<RawMessage[]>(`*[_type == "message" && defined(date) && hidden != true && (defined(video.asset) || defined(youtubeUrl) || defined(textHi))] | order(date desc) {
    _id, titleHi, titleEn, textHi, textEn, "videoUrl": video.asset->url, youtubeUrl, "cover": cover{${IMG}},
    "eventSlug": event->slug.current, date, pinHome, showUntil
  }`);
  return rows?.map((r) => ({
    id: r._id, title: l(r.titleHi, r.titleEn), text: opt(r.textHi, r.textEn), videoUrl: r.videoUrl,
    youtubeId: r.videoUrl || !r.youtubeUrl ? undefined : youtubeId(r.youtubeUrl) || undefined,
    cover: img(r.cover), eventSlug: r.eventSlug, date: r.date, pinHome: r.pinHome !== false, showUntil: r.showUntil,
  })) ?? null;
}

type RawTeaching = {
  slug: string; titleHi: string; titleEn?: string; scripture: Scripture; verse?: string;
  summaryHi: string; summaryEn?: string; bodyHi: string; bodyEn?: string; youtubeUrl?: string; publishedAt?: string;
};

/** Teachings written in the Studio, newest first. Paragraphs are separated by a blank line. */
export async function sanityTeachings(): Promise<Teaching[] | null> {
  const rows = await query<RawTeaching[]>(
    `*[_type == "teaching" && defined(slug.current) && defined(bodyHi)] | order(coalesce(publishedAt, _createdAt) desc) {"slug": slug.current, titleHi, titleEn, scripture, verse, summaryHi, summaryEn, bodyHi, bodyEn, youtubeUrl, publishedAt}`,
  );
  if (!rows) return null;
  const paras = (s?: string) => (s ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return rows.map((r) => {
    const hi = paras(r.bodyHi), en = paras(r.bodyEn);
    return {
      slug: r.slug, title: l(r.titleHi, r.titleEn), scripture: r.scripture ?? "life", verse: r.verse || undefined,
      summary: l(r.summaryHi, r.summaryEn), date: r.publishedAt,
      // English paragraphs pair with Hindi ones only when the counts match; otherwise Hindi is shown.
      body: hi.map((p, i) => l(p, en.length === hi.length ? en[i] : undefined)),
      youtubeId: r.youtubeUrl ? youtubeId(r.youtubeUrl) || undefined : undefined,
    };
  });
}
