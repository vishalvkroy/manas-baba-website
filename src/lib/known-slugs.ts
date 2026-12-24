import { archive } from "@/content/archive";
import { kathas, states } from "@/content/data";
import { guides } from "@/content/guides";
import { posts } from "@/content/blog";
import { SANITY } from "./sanity";

/**
 * Which dynamic URLs exist, checked in the proxy before rendering. With streamed rendering a page
 * that calls notFound() has often already sent "200", so unknown slugs are answered with a real 404
 * here (audit H1). Event slugs come from Sanity, cached in memory for a minute.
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
  if (eventCache && Date.now() - eventCache.at < 60_000) return eventCache.slugs;
  try {
    const q = encodeURIComponent(`*[_type == "event" && defined(slug.current) && hidden != true].slug.current`);
    const res = await fetch(`https://${SANITY.projectId}.apicdn.sanity.io/v${SANITY.apiVersion}/data/query/${SANITY.dataset}?query=${q}&perspective=published`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    const list = ((await res.json()) as { result: string[] }).result;
    eventCache = { at: Date.now(), slugs: new Set([...list, ...archive.map((a) => a.slug)]) };
    return eventCache.slugs;
  } catch {
    return null; // Unknown: let the page decide rather than 404 a real event.
  }
}

/** Top-level sections. Anything else is certainly not a page. */
const TOP = new Set(["about", "blog", "contact", "dakshina", "events", "gau-abhiyan", "guide", "katha", "katha-aayojan", "katha-abroad", "media", "seva", "teachings", "opengraph-image", "hi", "en", "_not-found-page"]);
/** Words people type for a section that has another name. */
const ALIAS: Record<string, string> = {
  "about-us": "about", biography: "about", parichay: "about", "contact-us": "contact", sampark: "contact",
  book: "katha-aayojan", booking: "katha-aayojan", "book-katha": "katha-aayojan", aayojan: "katha-aayojan", ayojan: "katha-aayojan",
  fee: "dakshina", fees: "dakshina", charges: "dakshina", shulk: "dakshina",
  donate: "seva", donation: "seva", daan: "seva", videos: "media", video: "media", photos: "media", gallery: "media",
  schedule: "events", programs: "events", karyakram: "events", kathas: "katha", gau: "gau-abhiyan", "gau-seva": "gau-abhiyan", guides: "guide",
};

/** False only when the path is certainly not a page. `path` has no locale prefix. */
export async function exists(path: string): Promise<boolean> {
  const seg = path.split("/").filter(Boolean);
  if (seg[0] && !TOP.has(seg[0])) return false;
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

function distance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

/** The closest name in `pool`, if near enough to be a typo: 2 edits for short words, a quarter of the length for long ones. */
function nearest(word: string, pool: Iterable<string>): string | null {
  let best: string | null = null;
  let bestD = Math.max(2, Math.floor(word.length / 4)) + 1;
  for (const c of pool) {
    if (Math.abs(c.length - word.length) >= bestD) continue;
    const d = distance(word, c);
    if (d < bestD) [best, bestD] = [c, d];
  }
  return best;
}

/**
 * For a mistyped URL ("/Katha", "/gide/bhagwat-katha-kharch", "/contact-us"), the page that was meant.
 * Null when nothing is close. `path` has no locale prefix; the result never loops back to itself.
 */
export async function correct(path: string): Promise<string | null> {
  let raw = path;
  try { raw = decodeURIComponent(path); } catch { /* keep as typed */ }
  const seg = raw.toLowerCase().replace(/[_\s]+/g, "-").split("/").filter(Boolean);
  if (!seg.length) return null;
  if (!TOP.has(seg[0])) seg[0] = ALIAS[seg[0]] ?? nearest(seg[0], [...TOP].filter((t) => !["hi", "en", "opengraph-image", "_not-found-page"].includes(t))) ?? seg[0];
  if (seg.length === 2) {
    const pool = seg[0] === "guide" ? fixed.guide : seg[0] === "blog" ? fixed.blog : seg[0] === "katha" ? fixed.katha : seg[0] === "events" ? ((await eventSlugs()) ?? archiveSlugs) : null;
    if (pool && !pool.has(seg[1])) seg[1] = nearest(seg[1], pool) ?? seg[1];
  }
  if (seg[0] === "events" && seg[1] === "state" && seg[2] && !fixed.state.has(seg[2])) seg[2] = nearest(seg[2], fixed.state) ?? seg[2];
  const fixedPath = "/" + seg.join("/");
  return fixedPath !== path && (await exists(fixedPath)) ? fixedPath : null;
}
