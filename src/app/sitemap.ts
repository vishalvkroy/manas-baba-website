import type { MetadataRoute } from "next";
import { localePath } from "@/i18n/config";
import { getAllEvents, getArchive, getDistricts, getKathas, getStates, getTeachings } from "@/lib/content";
import { indexableGuides } from "@/content/guides";
import { indexablePosts } from "@/content/blog";
import { abs } from "@/lib/seo";

/** Every page in both languages, each entry carrying its hreflang pair. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [kathas, states, events, teachings, archive, districts] = await Promise.all([getKathas(), getStates(), getAllEvents(), getTeachings(), getArchive(), getDistricts()]);
  // Only state pages with real kathas (past or planned) are listed; the others are noindex.
  const today = new Date().toISOString().slice(0, 10);
  const active = new Set([...archive.map((a) => a.state), ...events.map((e) => e.state)]);
  const paths: [string, number, string?][] = [
    ["/", 1], ["/about", 0.8], ["/katha", 0.9], ["/events", 0.9], ["/gau-abhiyan", 0.8], ["/seva", 0.7], ["/media", 0.6], ["/contact", 0.8], ["/katha-aayojan", 0.95], ["/dakshina", 0.6], ["/guide", 0.7],
    ...kathas.map((k) => [`/katha/${k.slug}`, 0.8] as [string, number]),
    ...states.filter((s) => active.has(s.slug)).map((s) => [`/events/state/${s.slug}`, 0.7] as [string, number]),
    ...districts.map((d) => [`/events/state/${d.state}/${d.slug}`, 0.7] as [string, number]),
    ...indexableGuides().map((g) => [`/guide/${g.slug}`, 0.7, g.updated] as [string, number, string]),
    // Past events stop changing once they end; upcoming ones get no date (a future lastmod is invalid).
    ...events.map((e) => [`/events/${e.slug}`, 0.7, e.end < today ? e.end : undefined] as [string, number, string?]),
    ...(teachings.length >= 3 ? [["/teachings", 0.7] as [string, number]] : []),
    ...teachings.map((x) => [`/teachings/${x.slug}`, 0.6] as [string, number]),
  ];
  // English-only pages for organisers abroad: no Hindi twin, so no alternates.
  const english: [string, number, string?][] = [["/katha-abroad", 0.9], ["/blog", 0.7], ...indexablePosts().map((p) => [`/blog/${p.slug}`, 0.7, p.updated] as [string, number, string])];
  return [
    ...paths.map(([path, priority, lastmod]) => ({
      url: abs(localePath("hi", path)),
      priority,
      ...(lastmod && { lastModified: lastmod }),
      alternates: { languages: { "hi-IN": abs(localePath("hi", path)), "en-IN": abs(localePath("en", path)) } },
    })),
    ...english.map(([path, priority, lastmod]) => ({ url: abs(localePath("en", path)), priority, ...(lastmod && { lastModified: lastmod }) })),
  ];
}
