import Link from "@/components/Link";
import { localePath, t } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { getKathas, getTeachings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MediaFilter } from "@/components/MediaFilter";
import { Lotus } from "@/components/Ornament";
import { scriptures, teachCopy } from "@/content/teachings";

export async function generateMetadata() {
  const locale = await getLocale();
  const c = teachCopy[locale];
  // Until a few real teachings exist the page is a placeholder list, so it stays out of search (audit M4).
  return pageMetadata({ locale, path: "/teachings", title: c.title, description: c.intro, noindex: (await getTeachings()).length < 3 });
}

export default async function Teachings() {
  const locale = await getLocale();
  const c = teachCopy[locale];
  const [list, kathas] = await Promise.all([getTeachings(), getKathas()]);
  const used = [...new Set(list.map((x) => x.scripture))];

  return (
    <>
      <PageHeader title={c.title} intro={c.intro}>
        <Breadcrumbs locale={locale} items={[{ name: c.title, path: "/teachings" }]} />
      </PageHeader>
      <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
        {list.length ? (
          <MediaFilter chips={used.map((s) => ({ value: s, label: t(scriptures[s], locale) }))} labels={{ search: c.search, all: c.all, none: c.none, results: c.results }}>
            <ul data-block className="grid gap-6 sm:grid-cols-2">
              {list.map((x) => (
                <li key={x.slug} className="reveal" data-cat={x.scripture} data-q={`${x.title.hi} ${x.title.en ?? ""} ${x.summary.hi} ${x.summary.en ?? ""} ${x.verse ?? ""}`.toLowerCase()}>
                  <Link href={localePath(locale, `/teachings/${x.slug}`)} className="group flex h-full flex-col border border-gold/40 bg-card p-6 transition-shadow hover:shadow-xl">
                    <span className="kicker text-gold-ink">{t(scriptures[x.scripture], locale)}</span>
                    <span className="mt-2 font-display text-2xl leading-snug text-accent group-hover:text-brand">{t(x.title, locale)}</span>
                    {x.verse && <span className="mt-3 line-clamp-2 border-l-2 border-gold/60 pl-3 font-display italic text-ink-soft" lang="sa">{x.verse}</span>}
                    <span className="mt-3 flex-1 text-ink-soft">{t(x.summary, locale)}</span>
                    <span className="link-arrow mt-4">{c.read} <span className="arr" aria-hidden>→</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </MediaFilter>
        ) : (
          <div className="text-center">
            <Lotus className="mx-auto h-10 w-16 text-gold" />
            <p className="mt-4 text-lg text-ink-soft">{c.soon}</p>
            <ul className="mt-8 flex flex-wrap justify-center gap-3">
              {kathas.map((k) => <li key={k.slug}><Link href={localePath(locale, `/katha/${k.slug}`)} className="btn btn-ghost">{t(k.name, locale)}</Link></li>)}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
