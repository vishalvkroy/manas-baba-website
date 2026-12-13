import "server-only";
import { kathas, states } from "@/content/data";
import { cmsConfigured, cmsQuery } from "@/lib/cms";

export type AdminEvent = {
  _id: string; slug: string; katha: string; state: string; start: string; end: string; startTime?: string;
  titleHi: string; titleEn?: string; cityHi: string; cityEn?: string; venueHi: string; venueEn?: string;
  organiserHi?: string; contact?: string; liveUrl?: string; summaryHi?: string; summaryEn?: string;
  featured?: boolean; hidden?: boolean; posterUrl?: string;
};
const FIELDS = `_id, "slug": slug.current, katha, state, start, end, startTime, titleHi, titleEn, cityHi, cityEn, venueHi, venueEn,
  organiserHi, contact, liveUrl, summaryHi, summaryEn, featured, hidden, "posterUrl": poster.asset->url`;

export async function adminEvents(): Promise<AdminEvent[] | null> {
  if (!cmsConfigured()) return null;
  return cmsQuery<AdminEvent[]>(`*[_type == "event" && defined(start)] | order(start desc) {${FIELDS}}`).catch((err) => {
    console.error("[admin] events", err);
    return null;
  });
}
export async function adminEvent(id: string): Promise<AdminEvent | null> {
  return cmsQuery<AdminEvent | null>(`*[_type == "event" && _id == $id][0] {${FIELDS}}`, { id });
}

export const kathaOpts = () => kathas.map((k) => ({ slug: k.slug, hi: k.name.hi, en: k.name.en ?? k.name.hi, days: k.days }));
export const stateOpts = () => states.map((x) => ({ slug: x.slug, hi: x.name.hi, en: x.name.en ?? x.name.hi }));
