import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getEventsSplit, getKatha, getKathas, getStates } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EventRow } from "@/components/Cards";

export async function generateStaticParams() {
  return (await getKathas()).map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/katha/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const k = await getKatha(slug);
  if (!k) return {};
  return pageMetadata({ locale, path: `/katha/${slug}`, title: t(k.name, locale), description: t(k.summary, locale) });
}

export default async function KathaPage({ params }: PageProps<"/[lang]/katha/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const k = await getKatha(slug);
  if (!k) notFound();
  const dict = getDictionary(locale);
  const [{ upcoming }, states] = await Promise.all([getEventsSplit(), getStates()]);
  const next = upcoming.filter((e) => e.katha === slug);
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
