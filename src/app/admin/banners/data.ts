import "server-only";
import { cmsConfigured, cmsQuery } from "@/lib/cms";

export type AdminBanner = {
  _id: string; titleHi: string; titleEn?: string; textHi?: string; textEn?: string; link?: string; eventId?: string;
  placement?: string[]; showFrom?: string; showUntil?: string; active?: boolean; imageUrl?: string;
};
const FIELDS = `_id, titleHi, titleEn, textHi, textEn, link, "eventId": event._ref, placement, showFrom, showUntil, active, "imageUrl": image.asset->url`;

export async function adminBanners(): Promise<AdminBanner[] | null> {
  if (!cmsConfigured()) return null;
  return cmsQuery<AdminBanner[]>(`*[_type == "promo"] | order(_updatedAt desc) {${FIELDS}}`).catch(() => null);
}
export const adminBanner = (id: string) => cmsQuery<AdminBanner | null>(`*[_type == "promo" && _id == $id][0] {${FIELDS}}`, { id });

/** Upcoming, visible events a banner can point at. */
export async function bannerEvents(today: string) {
  if (!cmsConfigured()) return [];
  return cmsQuery<{ _id: string; titleHi: string; start: string }[]>(
    `*[_type == "event" && hidden != true && end >= $d] | order(start asc) {_id, titleHi, start}`, { d: today },
  ).catch(() => []);
}

export const PLACES = [
  { value: "home", label: "होम पेज पर बड़ा बैनर" },
  { value: "events", label: "कार्यक्रम पेज पर बड़ा बैनर" },
  { value: "strip", label: "हर पेज के ऊपर पतली पट्टी" },
];
