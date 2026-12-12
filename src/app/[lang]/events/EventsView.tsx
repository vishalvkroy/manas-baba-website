import Link from "@/components/Link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getEventsSplit, getKathas, getSpotlight, getStates, getToday } from "@/lib/content";
import { eventStatus } from "@/components/EventCard";
import { Spotlight } from "@/components/Promo";
import { Eyebrow, FolioCorners } from "@/components/Ornament";
import { EventsExplorer, type ExplorerItem } from "./EventsExplorer";

const copy = {
  hi: {
    find: "आयोजन खोजें", byState: "राज्य अनुसार आयोजन",
    host: "क्या आप अपने नगर में श्रीमद्भागवत कथा आयोजित करना चाहते हैं?",
    hostText: "अपने नगर में आध्यात्मिक आयोजन हेतु आधिकारिक प्रबंधन टीम से संपर्क करें। आपको एक संदर्भ संख्या मिलेगी और कार्यालय आपसे संपर्क करेगा।",
    hostCta: "कथा आयोजन हेतु अनुरोध भेजें",
  },
  en: {
    find: "Find an event", byState: "Events by state",
    host: "Would you like to organise a Bhagwat Katha?",
    hostText: "Connect with the official management team to enquire about organising a spiritual gathering in your city. You'll get a reference number and the office will call you back.",
    hostCta: "Enquire about organising a katha",
  },
} as const;

/** Shared by /events and /events/state/[state]. State pages stay real URLs, so each is indexable. */
export async function EventsView({ locale, state, children }: { locale: Locale; state?: string; children?: React.ReactNode }) {
  const dict = getDictionary(locale);
  const c = copy[locale];
  const [{ upcoming, past }, states, kathas, spot, today] = await Promise.all([getEventsSplit(state), getStates(), getKathas(), getSpotlight("events"), getToday()]);
  const kathaName = (slug: string) => { const k = kathas.find((x) => x.slug === slug); return k ? t(k.name, locale) : undefined; };
  const stateName = (s: string) => t(states.find((x) => x.slug === s)?.name ?? { hi: s }, locale);
  const items: ExplorerItem[] = [...upcoming, ...past.toReversed()].map((e) => ({
    e, status: eventStatus(e, today), stateName: stateName(e.state), katha: kathaName(e.katha),
    search: [e.city.hi, e.city.en, e.venue.hi, e.venue.en, e.title.hi, e.title.en, stateName(e.state)].filter(Boolean).join(" ").toLowerCase(),
  }));

  return (
    <>
      {/* On a state page, an event spotlight shows only for that state; a general banner shows everywhere. */}
      {spot && (!state || !spot.event || spot.event.state === state) && <Spotlight spot={spot} locale={locale} stateName={stateName} />}

      <section aria-labelledby="find-h" className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <Eyebrow className="justify-start">{dict.events.title}</Eyebrow>
        <h2 id="find-h" className="h-section mt-3 text-accent">{c.find}</h2>
        <div className="mt-8">
          <EventsExplorer
            items={items} locale={locale} fixedState={state}
            states={states.map((s) => ({ value: s.slug, label: t(s.name, locale) }))}
            kathas={kathas.map((k) => ({ value: k.slug, label: t(k.name, locale) }))}
          />
        </div>

        <nav aria-label={c.byState} className="mt-14 border-t border-line pt-6">
          <p className="kicker text-gold-ink">{c.byState}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-ink-soft">
            {states.map((s) => (
              <li key={s.slug}>
                <Link href={localePath(locale, `/events/state/${s.slug}`)} aria-current={state === s.slug ? "page" : undefined}
                  className={`hover:text-brand ${state === s.slug ? "font-semibold text-accent" : ""}`}>{t(s.name, locale)}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {children}

      <section aria-labelledby="host-h" className="section-dark text-paper">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
          <div className="folio px-6 py-12 text-center sm:px-14"><FolioCorners />
            <h2 id="host-h" className="h-section">{c.host}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-paper/80">{c.hostText}</p>
            <Link href={localePath(locale, "/katha-aayojan")} className="btn btn-primary mt-8">{c.hostCta} <span className="arr" aria-hidden>→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
