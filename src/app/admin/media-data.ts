import "server-only";
import { cmsConfigured, cmsQuery } from "@/lib/cms";

/*
 * Reads for the messages, videos and photos sections of the admin panel. Every list shows hidden
 * items too (greyed out) so they can be switched back on.
 */
const list = <T,>(groq: string, params: Record<string, unknown> = {}) =>
  cmsConfigured() ? cmsQuery<T[]>(groq, params).catch((err) => (console.error("[admin] media", err), null)) : Promise.resolve(null);
const one = <T,>(groq: string, id: string) => cmsQuery<T | null>(groq, { id }).catch(() => null);

export type AdminMessage = {
  _id: string; titleHi: string; titleEn?: string; textHi?: string; textEn?: string; videoId?: string; videoUrl?: string;
  youtubeUrl?: string; coverUrl?: string; eventId?: string; date: string; pinHome?: boolean; showUntil?: string; hidden?: boolean;
};
const MSG = `_id, titleHi, titleEn, textHi, textEn, "videoId": video.asset._ref, "videoUrl": video.asset->url, youtubeUrl,
  "coverUrl": cover.asset->url, "eventId": event._ref, date, pinHome, showUntil, hidden`;
export const adminMessages = () => list<AdminMessage>(`*[_type == "message"] | order(date desc)[0...100] {${MSG}}`);
export const adminMessage = (id: string) => one<AdminMessage>(`*[_type == "message" && _id == $id][0] {${MSG}}`, id);

export type AdminVideo = { _id: string; titleHi: string; titleEn?: string; youtubeUrl: string; kind?: string; katha?: string; eventId?: string; hidden?: boolean };
const VID = `_id, titleHi, titleEn, youtubeUrl, kind, katha, "eventId": event._ref, hidden`;
export const adminVideos = () => list<AdminVideo>(`*[_type == "video"] | order(_createdAt desc)[0...200] {${VID}}`);
export const adminVideo = (id: string) => one<AdminVideo>(`*[_type == "video" && _id == $id][0] {${VID}}`, id);

export type AdminPhoto = { _id: string; altHi: string; altEn?: string; kind?: string; eventId?: string; hidden?: boolean; url?: string };
export const adminPhotos = () =>
  list<AdminPhoto>(`*[_type == "photo"] | order(_createdAt desc)[0...300] {_id, altHi, altEn, kind, "eventId": event._ref, hidden, "url": image.asset->url}`);

/** Events to tag media with: newest first, past ones included (recordings come after the katha). */
export const pickEvents = async () => (await list<{ _id: string; titleHi: string }>(`*[_type == "event" && hidden != true] | order(start desc)[0...60] {_id, titleHi}`)) ?? [];

export const VIDEO_KINDS = [
  { value: "katha", label: "कथा" }, { value: "pravachan", label: "प्रवचन" }, { value: "bhajan", label: "भजन" }, { value: "short", label: "छोटी क्लिप" },
];
export const PHOTO_KINDS = [{ value: "katha", label: "कथा" }, { value: "darshan", label: "दर्शन" }, { value: "portrait", label: "महाराज जी" }];
