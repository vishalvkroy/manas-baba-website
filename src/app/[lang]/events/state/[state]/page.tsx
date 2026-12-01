import { notFound } from "next/navigation";
import { t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getState, getStates } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EventsView } from "../../EventsView";

export async function generateStaticParams() {
  return (await getStates()).map((s) => ({ state: s.slug }));
}

const heading = (name: string, locale: "hi" | "en", phrase: string) => (locale === "hi" ? `${name} ${phrase}` : `Katha events in ${name}`);

export async function generateMetadata({ params }: PageProps<"/[lang]/events/state/[state]">) {
  const [{ state }, locale] = await Promise.all([params, getLocale()]);
  const s = await getState(state);
  if (!s) return {};
  const title = heading(t(s.name, locale), locale, getDictionary(locale).events.inState);
  return pageMetadata({ locale, path: `/events/state/${state}`, title, description: title });
}

export default async function StateEvents({ params }: PageProps<"/[lang]/events/state/[state]">) {
  const [{ state }, locale] = await Promise.all([params, getLocale()]);
  const s = await getState(state);
  if (!s) notFound();
  const dict = getDictionary(locale);
  const title = heading(t(s.name, locale), locale, dict.events.inState);
  return (
    <>
      <PageHeader title={title}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.events, path: "/events" }, { name: t(s.name, locale), path: `/events/state/${state}` }]} />
      </PageHeader>
      <EventsView locale={locale} state={state} />
    </>
  );
}
