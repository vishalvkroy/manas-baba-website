import Link from "@/components/Link";
import { localePath, t } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { guideCopy, guides } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookCta } from "@/components/BookCta";

export async function generateMetadata() {
  const locale = await getLocale();
  const c = guideCopy[locale];
  return pageMetadata({ locale, path: "/guide", title: c.title, description: c.intro });
}

export default async function Guides() {
  const locale = await getLocale();
  const c = guideCopy[locale];
  return (
    <>
      <PageHeader title={c.title} intro={c.intro}>
        <Breadcrumbs locale={locale} items={[{ name: c.title, path: "/guide" }]} />
      </PageHeader>
      <ul className="mx-auto grid max-w-6xl gap-5 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link href={localePath(locale, `/guide/${g.slug}`)} className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-shadow hover:shadow-lg">
              <h2 className="font-display text-2xl text-accent group-hover:text-brand">{t(g.title, locale)}</h2>
              <p className="mt-3 flex-1 text-ink-soft">{t(g.summary, locale)}</p>
              <span className="link-arrow mt-4">{c.read} <span className="arr" aria-hidden>→</span></span>
            </Link>
          </li>
        ))}
      </ul>
      <BookCta locale={locale} />
    </>
  );
}
