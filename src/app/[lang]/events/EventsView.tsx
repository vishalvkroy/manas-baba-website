import Link from "next/link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getEventsSplit, getKathas, getSpotlight, getStates } from "@/lib/content";
import { EventRow } from "@/components/Cards";
import { Section } from "@/components/Section";
import { Spotlight } from "@/components/Promo";

/** Shared by /events and /events/state/[state]. State filters are real URLs, so each is indexable. */
export async function EventsView({ locale, state }: { locale: Locale; state?: string }) {
  const dict = getDictionary(locale);
  const [{ upcoming, past }, states, kathas, spot] = await Promise.all([getEventsSplit(state), getStates(), getKathas(), getSpotlight("events")]);
  const kathaName = (slug: string) => { const k = kathas.find((x) => x.slug === slug); return k ? t(k.name, locale) : undefined; };
  const stateName = (s: string) => t(states.find((x) => x.slug === s)?.name ?? { hi: s }, locale);
  const chip = "rounded-full border px-4 py-2 text-sm font-semibold";

  return (
    <>
      <nav aria-label={dict.events.byState} className="mx-auto max-w-6xl px-4 pt-8">
        <ul className="flex gap-2 overflow-x-auto pb-2">
          <li className="shrink-0"><Link href={localePath(locale, "/events")} aria-current={!state ? "page" : undefined} className={`${chip} block ${!state ? "border-brand bg-brand text-brand-ink" : "border-line bg-card"}`}>{dict.events.allStates}</Link></li>
          {states.map((s) => (
            <li key={s.slug} className="shrink-0">
              <Link href={localePath(locale, `/events/state/${s.slug}`)} aria-current={state === s.slug ? "page" : undefined} className={`${chip} block ${state === s.slug ? "border-brand bg-brand text-brand-ink" : "border-line bg-card"}`}>
                {t(s.name, locale)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {/* On a state page, an event spotlight shows only for that state; a general banner shows everywhere. */}
      {spot && (!state || !spot.event || spot.event.state === state) && <div className="mt-8"><Spotlight spot={spot} locale={locale} stateName={stateName} /></div>}
      <Section title={dict.events.upcoming}>
        {upcoming.length ? (
          <ul className="mx-auto max-w-4xl">{upcoming.map((e) => <EventRow key={e.slug} e={e} locale={locale} stateName={stateName(e.state)} katha={kathaName(e.katha)} />)}</ul>
        ) : <p className="text-center text-ink-soft">{dict.events.none}</p>}
      </Section>
      {past.length > 0 && (
        <Section title={dict.events.past} tone="warm">
          <ul className="mx-auto max-w-4xl opacity-75">{past.map((e) => <EventRow key={e.slug} e={e} locale={locale} stateName={stateName(e.state)} katha={kathaName(e.katha)} />)}</ul>
        </Section>
      )}
    </>
  );
}
