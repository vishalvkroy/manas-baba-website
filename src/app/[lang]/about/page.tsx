import { t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getProfile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export async function generateMetadata() {
  const locale = await getLocale();
  const p = await getProfile();
  return pageMetadata({ locale, path: "/about", title: getDictionary(locale).nav.about, description: t(p.shortBio, locale) });
}

export default async function About() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const p = await getProfile();
  return (
    <>
      <PageHeader title={t(p.name, locale)} intro={t(p.shortBio, locale)}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.about, path: "/about" }]} />
      </PageHeader>
      <Section id="journey" title={locale === "hi" ? "जीवन परिचय एवं आध्यात्मिक यात्रा" : "Life and spiritual journey"}>
        <ol className="relative mx-auto max-w-3xl space-y-8 border-l-2 border-gold/50 pl-6">
          {p.bio.map((b) => (
            <li key={b.hi} className="reveal relative">
              <span className="absolute -left-[33px] top-2 h-4 w-4 rounded-full border-2 border-gold bg-paper" aria-hidden />
              <p className="text-lg">{t(b, locale)}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="mission" title={dict.home.missionTitle} tone="warm">
        <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {p.mission.map((m) => (
            <li key={m.hi} className="reveal rounded-2xl border border-line bg-card p-5"><span className="text-gold" aria-hidden>✦ </span>{t(m, locale)}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
