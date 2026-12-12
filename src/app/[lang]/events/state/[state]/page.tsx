import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getArchive, getDistricts, getEventsSplit, getState, getStates } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PastKathas } from "@/components/PastKathas";
import { EventsView } from "../../EventsView";

export async function generateStaticParams() {
  return (await getStates()).map((s) => ({ state: s.slug }));
}

const heading = (name: string, locale: Locale) => (locale === "hi" ? `${name} में भागवत कथा एवं राम कथा` : `Bhagwat Katha and Ram Katha in ${name}`);

/** One line written from this state's real kathas, so each state page says something specific. */
async function stateFacts(state: string, name: string, locale: Locale) {
  const [archive, { upcoming }] = await Promise.all([getArchive(state), getEventsSplit(state)]);
  const places = [...new Set(archive.map((a) => t(a.district?.name ?? a.place, locale)))];
  const total = archive.length;
  const text = !total
    ? ""
    : locale === "hi"
      ? `बाल व्यास मानस जी महाराज ${name} में अब तक ${total} कथाएँ कर चुके हैं, जिनमें ${places.join(", ")} शामिल हैं। हर कथा की रिकॉर्डिंग नीचे देखें${upcoming.length ? " और आगामी कथा की जानकारी लें" : ""}।`
      : `Bal Vyas Manas Ji Maharaj has held ${total} kathas in ${name} so far, including ${places.join(", ")}. Watch each katha's recordings below${upcoming.length ? " and see the upcoming katha" : ""}.`;
  return { archive, upcoming, text, indexable: total > 0 || upcoming.length > 0 };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/events/state/[state]">) {
  const [{ state }, locale] = await Promise.all([params, getLocale()]);
  const s = await getState(state);
  if (!s) return {};
  const name = t(s.name, locale);
  const f = await stateFacts(state, name, locale);
  const description = f.text || (locale === "hi" ? `${name} में बाल व्यास मानस जी महाराज की कथा के आयोजन हेतु संपर्क करें।` : `Enquire about hosting a katha by Bal Vyas Manas Ji Maharaj in ${name}.`);
  // A state with no katha yet stays out of search: an empty location page reads as a doorway page.
  return pageMetadata({ locale, path: `/events/state/${state}`, title: heading(name, locale), description, noindex: !f.indexable });
}

export default async function StateEvents({ params }: PageProps<"/[lang]/events/state/[state]">) {
  const [{ state }, locale] = await Promise.all([params, getLocale()]);
  const s = await getState(state);
  if (!s) notFound();
  const dict = getDictionary(locale);
  const name = t(s.name, locale);
  const [f, districts] = await Promise.all([stateFacts(state, name, locale), getDistricts(state)]);
  const hi = locale === "hi";
  return (
    <>
      <PageHeader title={heading(name, locale)} intro={f.text || undefined}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.events, path: "/events" }, { name, path: `/events/state/${state}` }]} />
      </PageHeader>
      {districts.length > 0 && (
        <nav aria-label={hi ? "ज़िले" : "Districts"} className="mx-auto max-w-6xl px-4 pt-10">
          <ul className="flex flex-wrap gap-2">
            {districts.map((d) => (
              <li key={d.slug}><Link href={localePath(locale, `/events/state/${state}/${d.slug}`)} className="inline-block rounded-full border border-gold/60 bg-card px-4 py-1.5 hover:bg-paper-2">{t(d.name, locale)} · {d.kathas.length} {hi ? "कथाएँ" : "kathas"}</Link></li>
            ))}
          </ul>
        </nav>
      )}
      <EventsView locale={locale} state={state}>
      {f.archive.length > 0 && (
        <section aria-labelledby="past-h" className="mx-auto max-w-6xl px-4 pb-16">
          <h2 id="past-h" className="h-section text-accent">{hi ? `${name} में हुई कथाएँ` : `Past kathas in ${name}`}</h2>
          <div className="mt-8"><PastKathas items={f.archive} locale={locale} districtLinks={districts.map((d) => d.slug)} /></div>
        </section>
      )}
      </EventsView>
    </>
  );
}
