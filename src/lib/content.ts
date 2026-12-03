/**
 * The only module that knows where content comes from. Events, gallery photos, videos and
 * contact details come from Sanity when it has any; otherwise the built-in content in
 * src/content is used, so the site never breaks if Sanity is empty or unreachable.
 * Sanity reads are cached and refreshed every 5 minutes, so Studio edits go live by themselves.
 */
import { cacheLife, cacheTag } from "next/cache";
import { events as localEvents, kathas, profile, seva, states, videos as localVideos } from "@/content/data";
import { gallery as localGallery } from "@/content/photos";
import type { KathaEvent } from "@/content/types";
import { sanityEvents, sanityGallery, sanitySettings, sanityVideos } from "./sanity";

const CMS = { stale: 60, revalidate: 300, expire: 86400 };

const byStart = (a: KathaEvent, b: KathaEvent) => a.start.localeCompare(b.start);

/** Today's date in India (YYYY-MM-DD), so an event stays "upcoming" through its last day. */
const todayIST = () => new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);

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
  cacheTag("videos");
  return (await sanityVideos()) ?? localVideos;
}

export async function getGallery() {
  "use cache";
  cacheLife(CMS);
  cacheTag("photos");
  return (await sanityGallery()) ?? localGallery;
}

export async function getAllEvents(): Promise<KathaEvent[]> {
  "use cache";
  cacheLife(CMS);
  cacheTag("events");
  return (await sanityEvents()) ?? localEvents;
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
