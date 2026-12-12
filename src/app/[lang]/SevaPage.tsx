import Link from "@/components/Link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getProfile, getSeva } from "@/lib/content";
import { PageHeader, Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SevaCard } from "@/components/Cards";
import { UpiDonate } from "@/components/UpiDonate";

/** Shared template for /gau-abhiyan and /seva: one card per project plus a support band. */
export async function SevaPage({ locale, group, path, title, intro }: {
  locale: Locale; group: "gau" | "seva"; path: string; title: string; intro: string;
}) {
  const dict = getDictionary(locale);
  const [items, p] = await Promise.all([getSeva(group), getProfile()]);
  return (
    <>
      <PageHeader title={title} intro={intro}>
        <Breadcrumbs locale={locale} items={[{ name: title, path }]} />
      </PageHeader>
      <Section title={title}>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => <SevaCard key={s.slug} s={s} locale={locale} index={i} />)}
        </div>
      </Section>
      <section id="support" className="section-dark scroll-mt-16 text-paper">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center">
          <h2 className="h-section text-gold">{dict.contact.donate}</h2>
          {p.upi && <div className="mt-8"><UpiDonate upi={p.upi} name={p.upiName} locale={locale} id={`upi-${group}`} /></div>}
          <p className="mt-6 opacity-80">{t({ hi: "रसीद एवं 80G विवरण हेतु कार्यालय से संपर्क करें।", en: "Contact the office for receipts and 80G details." }, locale)}</p>
          <Link href={localePath(locale, "/contact")} className="btn mt-6 bg-paper text-accent">{dict.nav.contact}</Link>
        </div>
      </section>
    </>
  );
}
