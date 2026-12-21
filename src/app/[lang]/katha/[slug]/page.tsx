import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getArchive, getEventsSplit, getKatha, getKathas, getStates } from "@/lib/content";
import { indexableGuides } from "@/content/guides";
import { dateRange } from "@/lib/format";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EventRow } from "@/components/Cards";

export async function generateStaticParams() {
  return (await getKathas()).map((k) => ({ slug: k.slug }));
}

/** One line built from the real katha record (YouTube streams), so the page says what it has actually done. */
async function record(slug: string, locale: Locale) {
  const [past, states] = await Promise.all([getArchive(), getStates()]);
  const list = past.filter((a) => a.katha === slug);
  const stateNames = [...new Set(list.map((a) => a.state))].map((s) => t(states.find((x) => x.slug === s)?.name ?? { hi: s }, locale));
  const since = list.length ? list[list.length - 1].start.slice(0, 4) : "";
  const line = !list.length ? "" : locale === "hi"
    ? `${since} से अब तक ${list.length} कथाएँ, ${stateNames.join(", ")} में।`
    : `${list.length} kathas since ${since}, in ${stateNames.join(", ")}.`;
  return { list, stateNames, line };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/katha/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const k = await getKatha(slug);
  if (!k) return {};
  const { line } = await record(slug, locale);
  const by = locale === "hi" ? "बाल व्यास मानस जी महाराज" : "Bal Vyas Manas Ji Maharaj";
  return pageMetadata({ locale, path: `/katha/${slug}`, title: `${t(k.name, locale)}: ${by}`, description: `${t(k.summary, locale)} ${line}`.trim() });
}

export default async function KathaPage({ params }: PageProps<"/[lang]/katha/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const k = await getKatha(slug);
  if (!k) notFound();
  const dict = getDictionary(locale);
  const [{ upcoming }, states] = await Promise.all([getEventsSplit(), getStates()]);
  const next = upcoming.filter((e) => e.katha === slug);
  const { list: past, stateNames, line } = await record(slug, locale);
  const hi = locale === "hi";
  const guides = indexableGuides().filter((g) => g.kind === "practical").slice(0, 6);
  const stateName = (s: string) => t(states.find((x) => x.slug === s)?.name ?? { hi: s }, locale);

  return (
    <>
      <PageHeader title={t(k.name, locale)} intro={t(k.summary, locale)}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.katha, path: "/katha" }, { name: t(k.name, locale), path: `/katha/${slug}` }]} />
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[2fr_1fr]">
        <div className="space-y-4 text-lg">
          {k.body.map((b) => <p key={b.hi}>{t(b, locale)}</p>)}
          <h2 className="pt-4 font-display text-2xl text-accent">{dict.katha.includes}</h2>
          <ul className="space-y-2">
            {k.arrangements.map((a) => <li key={a.hi} className="flex gap-2"><span className="text-gold" aria-hidden>✦</span>{t(a, locale)}</li>)}
          </ul>
        </div>
        <aside className="h-fit rounded-2xl border border-gold/40 bg-card p-6 shadow-lg md:sticky md:top-24">
          <dl className="space-y-3">
            <div><dt className="text-sm text-ink-soft">{dict.katha.duration}</dt><dd className="text-xl font-semibold">{k.days} {dict.katha.days}</dd></div>
            <div><dt className="text-sm text-ink-soft">{dict.events.dates}</dt><dd>{t(k.schedule, locale)}</dd></div>
          </dl>
          <Link href={localePath(locale, "/katha-aayojan#book")} className="btn btn-primary mt-6 w-full">{dict.cta.book}</Link>
        </aside>
      </div>
      {past.length > 0 && (
        <Section title={hi ? "अब तक हुई कथाएँ" : "Kathas given so far"} tone="warm">
          <p className="mx-auto mb-6 max-w-3xl text-center text-lg">{line} {hi ? "हर कथा की रिकॉर्डिंग उसके पेज पर है।" : "Each katha's recordings are on its page."}</p>
          <ul className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
            {past.map((a) => (
              <li key={a.slug}>
                <Link href={localePath(locale, `/events/${a.slug}`)} className="block rounded-xl border border-line bg-card p-4 hover:border-gold">
                  <span className="font-semibold">{t(a.place, locale)}{a.district && a.district.name.hi !== a.place.hi ? `, ${t(a.district.name, locale)}` : ""}</span>
                  <span className="block text-sm text-ink-soft">{stateName(a.state)} · {dateRange(a.start, a.end, locale)} · {a.videos.length} {hi ? "दिन की रिकॉर्डिंग" : "days recorded"}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section title={hi ? "आयोजन की तैयारी" : "Planning the katha"}>
        <ul className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={localePath(locale, `/guide/${g.slug}`)} className="block rounded-xl border border-line bg-card p-4 hover:border-gold">
                <span className="font-semibold">{t(g.title, locale)}</span>
                <span className="mt-1 block text-sm text-ink-soft">{t(g.description, locale)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: t(k.name, locale),
          serviceType: t(k.name, "en"),
          description: t(k.summary, locale),
          provider: { "@type": "Person", "@id": `${SITE_URL}/#person` },
          ...(stateNames.length && { areaServed: stateNames.map((name) => ({ "@type": "State", name })) }),
          url: `${SITE_URL}${localePath(locale, `/katha/${slug}`)}`,
        }}
      />
      {next.length > 0 && (
        <Section title={dict.events.upcoming} tone="warm">
          <ul className="mx-auto max-w-4xl">
            {next.map((e) => <EventRow key={e.slug} e={e} locale={locale} stateName={stateName(e.state)} />)}
          </ul>
        </Section>
      )}
    </>
  );
}
