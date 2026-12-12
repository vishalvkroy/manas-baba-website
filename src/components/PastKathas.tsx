import Link from "@/components/Link";
import { localePath, t, type Locale } from "@/i18n/config";
import { kathaNames, type PastKatha } from "@/content/archive";
import { states } from "@/content/data";
import { dateRange } from "@/lib/format";
import { VideoFacade } from "./VideoFacade";

const copy = {
  hi: { day: "भाग", watch: "पूरी कथा देखें", more: "इस ज़िले की सभी कथाएँ" },
  en: { day: "Part", watch: "Watch the full katha", more: "All kathas in this district" },
} as const;

export const kathaTitle = (a: PastKatha, locale: Locale) =>
  `${t(kathaNames[a.katha], locale)}, ${t(a.place, locale)}${a.district && t(a.district.name, locale) !== t(a.place, locale) ? `, ${t(a.district.name, locale)}` : ""}`;

/**
 * Recordings of past kathas: day 1 plays in place (thumbnail until tapped), the other days link to YouTube.
 * `districtLinks` adds a link to the district page where one exists (pass the slugs that have pages).
 */
export function PastKathas({ items, locale, districtLinks = [] }: { items: PastKatha[]; locale: Locale; districtLinks?: string[] }) {
  const c = copy[locale];
  return (
    <ul className="grid gap-8 md:grid-cols-2">
      {items.map((a) => {
        const title = kathaTitle(a, locale);
        const state = states.find((s) => s.slug === a.state);
        return (
          <li key={a.slug} id={a.slug} className="scroll-mt-24 rounded-2xl border border-line bg-card p-4">
            <VideoFacade id={a.videos[0]} title={title} soon="" />
            <h3 className="mt-4 font-display text-2xl text-accent"><Link href={localePath(locale, `/events/${a.slug}`)} className="hover:text-brand">{title}</Link></h3>
            <p className="text-ink-soft"><time dateTime={a.start}>{dateRange(a.start, a.end, locale)}</time>{state && ` · ${t(state.name, locale)}`}</p>
            {a.videos.length > 1 && (
              <p className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                <span className="text-ink-soft">{c.watch}:</span>
                {a.videos.map((v, i) => (
                  <a key={v} href={`https://www.youtube.com/watch?v=${v}`} rel="noopener" className="rounded-full border border-gold/60 px-2.5 py-0.5 hover:bg-paper-2">{c.day} {i + 1}</a>
                ))}
              </p>
            )}
            {a.district && districtLinks.includes(a.district.slug) && (
              <Link href={localePath(locale, `/events/state/${a.state}/${a.district.slug}`)} className="link-arrow mt-3 inline-block text-sm">{c.more} <span className="arr" aria-hidden>→</span></Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
