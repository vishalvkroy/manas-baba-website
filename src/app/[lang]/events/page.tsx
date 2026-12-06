import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EventsView } from "./EventsView";

const head = {
  hi: { title: "जहाँ भक्ति एक साथ आती है", intro: "महाराज जी की आगामी श्रीमद्भागवत कथाएँ, आध्यात्मिक समागम और आयोजन यहाँ देखें।" },
  en: { title: "Where Devotion Comes Together", intro: "Discover upcoming Bhagwat Kathas, spiritual gatherings and events featuring Manas Ji Maharaj." },
} as const;

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/events", title: getDictionary(locale).events.title, description: head[locale].intro });
}

export default async function Events() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  return (
    <>
      <PageHeader eyebrow={dict.events.title} title={head[locale].title} intro={head[locale].intro}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.events, path: "/events" }]} />
      </PageHeader>
      <EventsView locale={locale} />
    </>
  );
}
