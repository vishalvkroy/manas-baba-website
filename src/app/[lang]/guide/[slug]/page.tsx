import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { localePath, t } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { getGuide, guideCopy, guides } from "@/content/guides";
import { getProfile } from "@/lib/content";
import { dateRange } from "@/lib/format";
import { abs, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { BookCta } from "@/components/BookCta";
import { AuthorBox, Byline } from "@/components/AuthorBox";

export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/guide/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const g = getGuide(slug);
  if (!g) return {};
  return pageMetadata({ locale, path: `/guide/${slug}`, title: t(g.title, locale), description: t(g.description, locale), noindex: !g.approved });
}

export default async function GuidePage({ params }: PageProps<"/[lang]/guide/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const g = getGuide(slug);
  if (!g) notFound();
  const c = guideCopy[locale];
  const p = await getProfile();
  const url = abs(localePath(locale, `/guide/${slug}`));
  const related = g.related.map(getGuide).filter((x) => x !== undefined);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article", headline: t(g.title, locale), description: t(g.description, locale), url, mainEntityOfPage: url,
            inLanguage: locale === "hi" ? "hi-IN" : "en-IN", dateModified: g.updated, datePublished: g.updated,
            author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: t(p.name, locale) },
            publisher: { "@type": "Person", "@id": `${SITE_URL}/#person` },
          },
          {
            "@type": "FAQPage",
            mainEntity: g.faq.map((f) => ({ "@type": "Question", name: t(f.q, locale), acceptedAnswer: { "@type": "Answer", text: t(f.a, locale) } })),
          },
        ],
      }} />
      <PageHeader title={t(g.title, locale)} intro={t(g.summary, locale)}>
        <Breadcrumbs locale={locale} items={[{ name: c.title, path: "/guide" }, { name: t(g.title, locale), path: `/guide/${slug}` }]} />
      </PageHeader>
      <article className="mx-auto max-w-3xl px-4 py-14 text-lg leading-relaxed">
        {!g.approved && <p role="note" className="mb-8 rounded-xl border border-gold bg-paper-2 p-4 text-base">{c.review}</p>}
        <Byline p={p} locale={locale}>{c.updated}: <time dateTime={g.updated}>{dateRange(g.updated, g.updated, locale)}</time></Byline>
        <div className="space-y-12">
          {g.blocks.map((b) => (
            <section key={b.h.hi}>
              <h2 className="font-display text-3xl text-accent">{t(b.h, locale)}</h2>
              {b.p?.map((x) => <p key={x.hi} className="mt-4">{t(x, locale)}</p>)}
              {b.list && (
                <ul className="mt-4 space-y-2">
                  {b.list.map((x) => <li key={x.hi} className="flex gap-3"><span className="mt-1 text-gold" aria-hidden>✦</span><span>{t(x, locale)}</span></li>)}
                </ul>
              )}
              {b.links && (
                <ul className="mt-4 flex flex-wrap gap-2 text-base">
                  {b.links.map((l) => <li key={l.path}><Link href={localePath(locale, l.path)} className="inline-block rounded-full border border-gold/50 bg-card px-4 py-1.5 hover:border-brand hover:text-brand">{t(l.label, locale)} →</Link></li>)}
                </ul>
              )}
            </section>
          ))}
          <section>
            <h2 className="font-display text-3xl text-accent">{c.faq}</h2>
            <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-card">
              {g.faq.map((f) => (
                <details key={f.q.hi} className="group p-5">
                  <summary className="cursor-pointer font-semibold marker:text-brand">{t(f.q, locale)}</summary>
                  <p className="mt-3 text-ink-soft">{t(f.a, locale)}</p>
                </details>
              ))}
            </div>
          </section>
          <AuthorBox p={p} locale={locale} />
        </div>
      </article>
      {related.length > 0 && (
        <aside className="border-t border-gold/40 bg-paper-2">
          <div className="mx-auto max-w-5xl px-4 py-12">
            <h2 className="mb-6 font-display text-2xl text-accent">{c.more}</h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}><Link href={localePath(locale, `/guide/${r.slug}`)} className="block h-full border border-gold/40 bg-card p-5 font-display text-xl text-accent hover:text-brand">{t(r.title, locale)}</Link></li>
              ))}
            </ul>
          </div>
        </aside>
      )}
      <BookCta locale={locale} />
    </>
  );
}
