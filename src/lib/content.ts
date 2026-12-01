/**
 * The only module that knows where content comes from. Today it reads local data;
 * later each getter becomes a Sanity GROQ query with the same return type.
 */
import { cacheLife, cacheTag } from "next/cache";
import { events, kathas, profile, seva, states, videos } from "@/content/data";
import type { KathaEvent } from "@/content/types";

const byStart = (a: KathaEvent, b: KathaEvent) => a.start.localeCompare(b.start);

/** Today's date in India (YYYY-MM-DD), so an event stays "upcoming" through its last day. */
const todayIST = () => new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);

export const getProfile = async () => profile;
export const getKathas = async () => kathas;
export const getKatha = async (slug: string) => kathas.find((k) => k.slug === slug);
export const getStates = async () => states;
export const getState = async (slug: string) => states.find((s) => s.slug === slug);
export const getSeva = async (group?: "gau" | "seva") => (group ? seva.filter((s) => s.group === group) : seva);
export const getVideos = async () => videos;
export const getEvent = async (slug: string) => events.find((e) => e.slug === slug);
export const getAllEvents = async () => events;

/** Upcoming and past events, recomputed at most every hour. */
export async function getEventsSplit(state?: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("events");
  const today = todayIST();
  const list = state ? events.filter((e) => e.state === state) : events;
  return {
    upcoming: list.filter((e) => e.end >= today).sort(byStart),
    past: list.filter((e) => e.end < today).sort(byStart).reverse(),
  };
}
