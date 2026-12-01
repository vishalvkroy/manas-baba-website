import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EventsView } from "./EventsView";

const intro = { hi: "देश के विभिन्न राज्यों में होने वाले कथा आयोजनों की तिथियाँ एवं स्थान।", en: "Dates and venues of upcoming kathas across India." };

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/events", title: getDictionary(locale).events.title, description: intro[locale] });
}

export default async function Events() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  return (
    <>
      <PageHeader title={dict.events.title} intro={intro[locale]}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.events, path: "/events" }]} />
      </PageHeader>
      <EventsView locale={locale} />
    </>
  );
}
