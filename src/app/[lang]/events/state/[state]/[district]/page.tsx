import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getDistrict, getDistricts, getEventsSplit, getProfile, getState } from "@/lib/content";
import { dateRange } from "@/lib/format";
import { abs, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { kathaNames } from "@/content/archive";
import { guides } from "@/content/guides";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PastKathas, kathaTitle } from "@/components/PastKathas";
import { BookCta } from "@/components/BookCta";

/**
 * District landing page ("bhagwat katha <district>"). Only districts with two or more real kathas
 * exist (getDistricts), and the page is built from those kathas' recordings, not from template text.
 */
export async function generateStaticParams() {
  return (await getDistricts()).map((d) => ({ state: d.state, district: d.slug }));
}

const heading = (district: string, locale: Locale) => (locale === "hi" ? `${district} में भागवत कथा` : `Bhagwat Katha in ${district}`);

export async function generateMetadata({ params }: PageProps<"/[lang]/events/state/[state]/[district]">) {
  const [{ state, district }, locale] = await Promise.all([params, getLocale()]);
  const [d, s] = await Promise.all([getDistrict(state, district), getState(state)]);
  if (!d || !s) return {};
  const name = t(d.name, locale);
  const places = d.kathas.map((k) => t(k.place, locale)).join(", ");
  const description = locale === "hi"
    ? `${name} (${t(s.name, locale)}) में बाल व्यास मानस जी महाराज की ${d.kathas.length} कथाएँ: ${places}। रिकॉर्डिंग देखें और अपने गाँव में कथा के लिए संपर्क करें।`
    : `${d.kathas.length} kathas by Bal Vyas Manas Ji Maharaj in ${name}, ${t(s.name, locale)}: ${places}. Watch the recordings and enquire about a katha in your village.`;
  return pageMetadata({ locale, path: `/events/state/${state}/${district}`, title: heading(name, locale), description });
}

export default async function DistrictPage({ params }: PageProps<"/[lang]/events/state/[state]/[district]">) {
  const [{ state, district }, locale] = await Promise.all([params, getLocale()]);
  const [d, s, p, { upcoming }] = await Promise.all([getDistrict(state, district), getState(state), getProfile(), getEventsSplit(state)]);
  if (!d || !s) notFound();
  const dict = getDictionary(locale);
  const hi = locale === "hi";
  const name = t(d.name, locale);
  const stateName = t(s.name, locale);
  const kinds = [...new Set(d.kathas.map((k) => t(kathaNames[k.katha], locale)))].join(hi ? " और " : " and ");
  const intro = hi
    ? `${stateName} के ${name} ज़िले में बाल व्यास मानस जी महाराज की ${d.kathas.length} कथाएँ हो चुकी हैं (${kinds})। हर कथा का पहला भाग यहीं देखें और बाकी भाग YouTube पर।`
    : `Bal Vyas Manas Ji Maharaj has held ${d.kathas.length} kathas in ${name} district, ${stateName} (${kinds}). Watch the first part of each here and the rest on YouTube.`;
  const url = abs(localePath(locale, `/events/state/${state}/${district}`));
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "ItemList", name: heading(name, locale), url,
        itemListElement: d.kathas.map((k, i) => ({
          "@type": "ListItem", position: i + 1,
          item: {
            "@type": "VideoObject", name: kathaTitle(k, locale), thumbnailUrl: `https://i.ytimg.com/vi/${k.videos[0]}/hqdefault.jpg`,
            embedUrl: `https://www.youtube-nocookie.com/embed/${k.videos[0]}`, contentUrl: `https://www.youtube.com/watch?v=${k.videos[0]}`,
            description: kathaTitle(k, locale), inLanguage: "hi",
            actor: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: t(p.name, "en") },
            contentLocation: { "@type": "Place", name: `${t(k.place, "en")}, ${t(d.name, "en")}, ${t(s.name, "en")}` },
          },
        })),
      }} />
      <PageHeader title={heading(name, locale)} intro={intro}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.events, path: "/events" }, { name: stateName, path: `/events/state/${state}` }, { name, path: `/events/state/${state}/${district}` }]} />
      </PageHeader>

      {upcoming.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-12" aria-labelledby="up-h">
          <h2 id="up-h" className="font-display text-2xl text-accent">{hi ? `${stateName} में आगामी कथा` : `Upcoming in ${stateName}`}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {upcoming.map((e) => (
              <li key={e.slug}><Link href={localePath(locale, `/events/${e.slug}`)} className="block rounded-2xl border border-gold/60 bg-card p-4 hover:shadow-md">
                <span className="block font-display text-xl text-accent">{t(e.title, locale)}</span>
                <span className="text-ink-soft">{dateRange(e.start, e.end, locale)} · {t(e.city, locale)}</span>
              </Link></li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-12" aria-labelledby="past-h">
        <h2 id="past-h" className="h-section text-accent">{hi ? `${name} में हुई कथाएँ` : `Kathas held in ${name}`}</h2>
        <div className="mt-8"><PastKathas items={d.kathas} locale={locale} /></div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <h2 className="font-display text-2xl text-accent">{hi ? "आयोजकों के लिए" : "For organisers"}</h2>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {guides.filter((g) => g.approved).map((g) => <li key={g.slug}><Link href={localePath(locale, `/guide/${g.slug}`)} className="text-brand underline">{t(g.title, locale)}</Link></li>)}
        </ul>
      </section>
      <BookCta locale={locale} />
    </>
  );
}
