import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getKathas } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { KathaCard } from "@/components/Cards";

const intro = {
  hi: "श्रीराम कथा, श्रीमद्भागवत कथा, शिव महापुराण कथा एवं प्रवचन के आयोजन हेतु जानकारी।",
  en: "Shri Ram Katha, Shrimad Bhagwat Katha, Shiv Mahapuran Katha and pravachan: what each involves and how to host one.",
};

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/katha", title: getDictionary(locale).katha.title, description: intro[locale] });
}

export default async function KathaList() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const kathas = await getKathas();
  return (
    <>
      <PageHeader title={dict.katha.title} intro={intro[locale]}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.katha, path: "/katha" }]} />
      </PageHeader>
      <Section title={dict.cta.allKatha}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {kathas.map((k, i) => <KathaCard key={k.slug} k={k} locale={locale} index={i} />)}
        </div>
      </Section>
    </>
  );
}
