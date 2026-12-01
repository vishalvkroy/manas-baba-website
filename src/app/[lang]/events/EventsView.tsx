import Link from "next/link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getEventsSplit, getStates } from "@/lib/content";
import { EventCard } from "@/components/Cards";
import { Section } from "@/components/Section";

/** Shared by /events and /events/state/[state]. State filters are real URLs, so each is indexable. */
export async function EventsView({ locale, state }: { locale: Locale; state?: string }) {
  const dict = getDictionary(locale);
  const [{ upcoming, past }, states] = await Promise.all([getEventsSplit(state), getStates()]);
  const stateName = (s: string) => t(states.find((x) => x.slug === s)?.name ?? { hi: s }, locale);
  const chip = "rounded-full border px-4 py-2 text-sm font-semibold";

  return (
    <>
      <nav aria-label={dict.events.byState} className="mx-auto max-w-6xl px-4 pt-8">
        <ul className="flex gap-2 overflow-x-auto pb-2">
          <li><Link href={localePath(locale, "/events")} aria-current={!state ? "page" : undefined} className={`${chip} ${!state ? "border-brand bg-brand text-brand-ink" : "border-line"}`}>{dict.events.allStates}</Link></li>
          {states.map((s) => (
            <li key={s.slug} className="shrink-0">
              <Link href={localePath(locale, `/events/state/${s.slug}`)} aria-current={state === s.slug ? "page" : undefined} className={`${chip} block ${state === s.slug ? "border-brand bg-brand text-brand-ink" : "border-line"}`}>
                {t(s.name, locale)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Section title={dict.events.upcoming}>
        {upcoming.length ? (
          <div className="grid gap-4 md:grid-cols-2">{upcoming.map((e) => <EventCard key={e.slug} e={e} locale={locale} stateName={stateName(e.state)} />)}</div>
        ) : <p className="text-center text-ink-soft">{dict.events.none}</p>}
      </Section>
      {past.length > 0 && (
        <Section title={dict.events.past} tone="warm">
          <div className="grid gap-4 opacity-80 md:grid-cols-2">{past.map((e) => <EventCard key={e.slug} e={e} locale={locale} stateName={stateName(e.state)} />)}</div>
        </Section>
      )}
    </>
  );
}
