/**
 * The only module that knows where content comes from. Events, gallery photos, videos and
 * contact details come from Sanity when it has any; otherwise the built-in content in
 * src/content is used, so the site never breaks if Sanity is empty or unreachable.
 * Sanity reads are cached and refreshed every 5 minutes, so Studio edits (and banner schedules)
 * go live by themselves within about 5 minutes.
 */
import { cacheLife, cacheTag } from "next/cache";
import { events as localEvents, kathas, profile, seva, states, videos as localVideos } from "@/content/data";
import { gallery as localGallery } from "@/content/photos";
import { archive, kathaNames, type PastKatha } from "@/content/archive";
import type { L10n } from "@/i18n/config";
import type { KathaEvent, Message, Promo, PromoPlace, Teaching } from "@/content/types";
import { channelVideos } from "./youtube";
import { sanityEvents, sanityGallery, sanityMessages, sanityPromos, sanitySettings, sanityTeachings, sanityVideos } from "./sanity";

const CMS = { stale: 60, revalidate: 300, expire: 86400 };

const byStart = (a: KathaEvent, b: KathaEvent) => a.start.localeCompare(b.start);

/** Today's date in India (YYYY-MM-DD), so an event stays "upcoming" through its last day. */
const todayIST = () => new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);

/** True when `now` falls inside an optional [from, until) window of ISO datetimes. */
const inWindow = (now: number, from?: string, until?: string) =>
  (!from || Date.parse(from) <= now) && (!until || Date.parse(until) > now);

export async function getProfile() {
  "use cache";
  cacheLife(CMS);
  cacheTag("settings");
  return { ...profile, ...(await sanitySettings()) };
}
export const getKathas = async () => kathas;
export const getKatha = async (slug: string) => kathas.find((k) => k.slug === slug);
export const getStates = async () => states;
export const getState = async (slug: string) => states.find((s) => s.slug === slug);
export const getSeva = async (group?: "gau" | "seva") => (group ? seva.filter((s) => s.group === group) : seva);
export async function getVideos() {
  "use cache";
  cacheLife(CMS);
  cacheTag("videos", "settings");
  // Videos picked in the Studio come first, then the channel's latest uploads, without repeats.
  const [picked, { social }] = await Promise.all([sanityVideos(), getProfile()]);
  const feed = social.youtube ? await channelVideos(social.youtube) : null;
  const seen = new Set(picked?.map((v) => v.youtubeId));
  const all = [...(picked ?? []), ...(feed ?? []).filter((v) => !seen.has(v.youtubeId))];
  return all.length ? all : localVideos;
}

export async function getGallery() {
  "use cache";
  cacheLife(CMS);
  cacheTag("photos");
  return (await sanityGallery()) ?? localGallery;
}

/** A past katha from the YouTube archive as a calendar event, so it gets its own page and Event data. */
const fromArchive = (a: PastKatha): KathaEvent => {
  const name = kathaNames[a.katha];
  return {
    slug: a.slug, katha: a.katha, state: a.state, start: a.start, end: a.end, startTime: a.startTime, recordings: a.videos,
    // "Shrimad Bhagwat Katha, Amroli Basti, Singrauli": the district is what people search for.
    title: {
      hi: [name.hi, a.place.hi, a.district && a.district.name.hi !== a.place.hi ? a.district.name.hi : ""].filter(Boolean).join(", "),
      en: [name.en, a.place.en, a.district && a.district.name.en !== a.place.en ? a.district.name.en : ""].filter(Boolean).join(", "),
    },
    city: a.district?.name ?? a.place, venue: a.place,
    time: { hi: `प्रतिदिन लगभग ${a.startTime} बजे से (लाइव प्रसारण के अनुसार)`, en: `Daily from about ${a.startTime} (as streamed live)` },
  };
};

export async function getAllEvents(): Promise<KathaEvent[]> {
  "use cache";
  cacheLife(CMS);
  cacheTag("events");
  const calendar = (await sanityEvents()) ?? localEvents;
  const known = new Set(calendar.map((e) => e.slug));
  return [...calendar, ...archive.filter((a) => !known.has(a.slug)).map(fromArchive)];
}

export const getEvent = async (slug: string) => (await getAllEvents()).find((e) => e.slug === slug);

/** Upcoming and past events, recomputed at most every hour. */
export async function getEventsSplit(state?: string) {
  "use cache";
  cacheLife(CMS);
  cacheTag("events");
  const today = todayIST();
  const events = await getAllEvents();
  const list = state ? events.filter((e) => e.state === state) : events;
  return {
    upcoming: list.filter((e) => e.end >= today).sort(byStart),
    past: list.filter((e) => e.end < today).sort(byStart).reverse(),
  };
}

/**
 * Banners scheduled for one place, highest priority first. A banner about an event also
 * stops after the event's last day, and one whose event was unpublished is skipped.
 */
export async function getPromos(place: PromoPlace): Promise<Promo[]> {
  "use cache";
  cacheLife(CMS);
  cacheTag("promos", "events");
  const [promos, events] = await Promise.all([sanityPromos(), getAllEvents()]);
  const now = Date.now();
  const today = todayIST();
  const endOf = (slug: string) => events.find((e) => e.slug === slug)?.end ?? "";
  return (promos ?? [])
    .filter((p) => p.placement.includes(place) && inWindow(now, p.showFrom, p.showUntil) && (!p.eventSlug || endOf(p.eventSlug) >= today))
    .sort((a, b) => b.priority - a.priority);
}

/**
 * The big spotlight on the home or events page: the top live banner for that place, or
 * else the first upcoming event ticked "Feature on home page" whose feature window is open.
 */
export async function getSpotlight(place: "home" | "events"): Promise<{ promo?: Promo; event?: KathaEvent } | null> {
  "use cache";
  cacheLife(CMS);
  cacheTag("promos", "events");
  const [[promo], { upcoming }] = await Promise.all([getPromos(place), getEventsSplit()]);
  if (promo) return { promo, event: promo.eventSlug ? upcoming.find((e) => e.slug === promo.eventSlug) : undefined };
  const now = Date.now();
  const event = upcoming.find((e) => e.featured && inWindow(now, e.featureFrom, e.featureUntil));
  return event ? { event } : null;
}

/** Hours a katha session is treated as live after its start time. */
const SESSION_HOURS = 4;

/**
 * The event streaming right now: one with a live link, on one of its days, within SESSION_HOURS
 * of its first session time (IST). Rechecked with the rest of the content every few minutes.
 */
export async function getLiveEvent(): Promise<KathaEvent | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 120, expire: 3600 });
  cacheTag("events");
  const { upcoming } = await getEventsSplit();
  const now = Date.now();
  const today = todayIST();
  return upcoming.find((e) => {
    if (!e.liveUrl || e.start > today || e.end < today) return false;
    const from = Date.parse(`${today}T${e.startTime ?? "13:00"}:00+05:30`);
    return now >= from && now < from + SESSION_HOURS * 36e5;
  }) ?? null;
}

/** All published messages from Maharaj ji, newest first. */
export async function getMessages(): Promise<Message[]> {
  "use cache";
  cacheLife(CMS);
  cacheTag("messages");
  return (await sanityMessages()) ?? [];
}

/** The newest message marked for the home page whose "until" time has not passed. */
export async function getHomeMessage(): Promise<Message | null> {
  "use cache";
  cacheLife(CMS);
  cacheTag("messages");
  const now = Date.now();
  return (await getMessages()).find((m) => m.pinHome && inWindow(now, undefined, m.showUntil)) ?? null;
}

/** Today's IST date for render-time status labels, cached so prerendering stays deterministic. */
export async function getToday(): Promise<string> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 86400 });
  return todayIST();
}

/** Teachings from the Studio, newest first. None are built in: nothing is published until the office writes it. */
export async function getTeachings(): Promise<Teaching[]> {
  "use cache";
  cacheLife(CMS);
  cacheTag("teachings");
  return (await sanityTeachings()) ?? [];
}
export const getTeaching = async (slug: string) => (await getTeachings()).find((x) => x.slug === slug);

/** Past kathas from the YouTube archive (src/content/archive.ts), optionally for one state. */
export const getArchive = async (state?: string) => (state ? archive.filter((a) => a.state === state) : archive);

/**
 * Districts that get their own landing page: at least two real kathas there, so each page has
 * substance (Search Console flags thin, near-duplicate location pages as doorways).
 */
export async function getDistricts(state?: string) {
  const map = new Map<string, { slug: string; state: string; name: L10n; kathas: PastKatha[] }>();
  for (const a of await getArchive(state)) {
    if (!a.district) continue;
    const d = map.get(a.district.slug) ?? { ...a.district, state: a.state, kathas: [] };
    d.kathas.push(a);
    map.set(a.district.slug, d);
  }
  return [...map.values()].filter((d) => d.kathas.length >= 2);
}
export const getDistrict = async (state: string, slug: string) => (await getDistricts(state)).find((d) => d.slug === slug);
