import type { MetadataRoute } from "next";
import { localePath } from "@/i18n/config";
import { getAllEvents, getKathas, getStates, getTeachings } from "@/lib/content";
import { abs } from "@/lib/seo";

/** Every page in both languages, each entry carrying its hreflang pair. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [kathas, states, events, teachings] = await Promise.all([getKathas(), getStates(), getAllEvents(), getTeachings()]);
  const paths: [string, number][] = [
    ["/", 1], ["/about", 0.8], ["/katha", 0.9], ["/events", 0.9], ["/gau-abhiyan", 0.8], ["/seva", 0.7], ["/media", 0.6], ["/teachings", 0.7], ["/contact", 0.9],
    ...kathas.map((k) => [`/katha/${k.slug}`, 0.8] as [string, number]),
    ...states.map((s) => [`/events/state/${s.slug}`, 0.6] as [string, number]),
    ...events.map((e) => [`/events/${e.slug}`, 0.7] as [string, number]),
    ...teachings.map((x) => [`/teachings/${x.slug}`, 0.6] as [string, number]),
  ];
  return paths.map(([path, priority]) => ({
    url: abs(localePath("hi", path)),
    priority,
    alternates: { languages: { "hi-IN": abs(localePath("hi", path)), "en-IN": abs(localePath("en", path)) } },
  }));
}
