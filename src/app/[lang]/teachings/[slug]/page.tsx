import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getProfile, getTeaching, getTeachings } from "@/lib/content";
import { abs, pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { VideoFacade } from "@/components/VideoFacade";
import { Divider, FolioCorners } from "@/components/Ornament";
import { scriptures, teachCopy } from "@/content/teachings";

export async function generateStaticParams() {
  const list = await getTeachings();
  // At least one entry is required for static generation; an unknown slug simply 404s.
  return list.length ? list.map((x) => ({ slug: x.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/teachings/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const x = await getTeaching(slug);
  if (!x) return {};
  return pageMetadata({ locale, path: `/teachings/${slug}`, title: t(x.title, locale), description: t(x.summary, locale) });
}

export default async function TeachingPage({ params }: PageProps<"/[lang]/teachings/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const [x, list, p] = await Promise.all([getTeaching(slug), getTeachings(), getProfile()]);
  if (!x) notFound();
  const c = teachCopy[locale];
  const more = list.filter((y) => y.slug !== slug && y.scripture === x.scripture).slice(0, 3);
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: t(x.title, locale), description: t(x.summary, locale),
        inLanguage: locale === "hi" ? "hi-IN" : "en-IN", url: abs(localePath(locale, `/teachings/${slug}`)),
        author: { "@type": "Person", name: t(p.name, locale) }, ...(x.date && { datePublished: x.date }),
        about: t(scriptures[x.scripture], locale), publisher: { "@type": "Person", name: dict.siteName },
      }} />
      <PageHeader eyebrow={t(scriptures[x.scripture], locale)} title={t(x.title, locale)} intro={t(x.summary, locale)}>
        <Breadcrumbs locale={locale} items={[{ name: c.title, path: "/teachings" }, { name: t(x.title, locale), path: `/teachings/${slug}` }]} />
      </PageHeader>
      <article className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
        {x.verse && (
          <blockquote className="folio mb-12 bg-card px-6 py-10 text-center"><FolioCorners />
            <p className="whitespace-pre-line font-display text-2xl leading-relaxed text-accent sm:text-3xl" lang="sa">{x.verse}</p>
            <div className="mt-6"><Divider /></div>
          </blockquote>
        )}
        <div className="space-y-5 text-lg leading-relaxed">
          {x.body.map((b, i) => <p key={i}>{t(b, locale)}</p>)}
        </div>
        {x.youtubeId && (
          <section className="mt-14">
            <h2 className="mb-4 font-display text-2xl text-accent">{c.video}</h2>
            <VideoFacade id={x.youtubeId} title={t(x.title, locale)} soon="" />
          </section>
        )}
      </article>
      {more.length > 0 && (
        <aside className="border-t border-gold/40 bg-paper-2">
          <div className="mx-auto max-w-5xl px-4 py-14">
            <h2 className="mb-6 font-display text-2xl text-accent">{c.more}</h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {more.map((y) => (
                <li key={y.slug}><Link href={localePath(locale, `/teachings/${y.slug}`)} className="block border border-gold/40 bg-card p-5 font-display text-xl text-accent hover:text-brand">{t(y.title, locale)}</Link></li>
              ))}
            </ul>
          </div>
        </aside>
      )}
    </>
  );
}
