import Link from "next/link";
import { notFound } from "next/navigation";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getAllEvents, getEvent, getKatha, getProfile, getState } from "@/lib/content";
import { dateRange } from "@/lib/format";
import { abs, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export async function generateStaticParams() {
  return (await getAllEvents()).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/events/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const e = await getEvent(slug);
  if (!e) return {};
  return pageMetadata({
    locale,
    path: `/events/${slug}`,
    title: t(e.title, locale),
    description: `${t(e.title, locale)} • ${dateRange(e.start, e.end, locale)} • ${t(e.venue, locale)}, ${t(e.city, locale)}`,
  });
}

export default async function EventPage({ params }: PageProps<"/[lang]/events/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const e = await getEvent(slug);
  if (!e) notFound();
  const dict = getDictionary(locale);
  const [k, s, p] = await Promise.all([getKatha(e.katha), getState(e.state), getProfile()]);
  const stateName = s ? t(s.name, locale) : e.state;
  const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(t(e.title, locale))}&dates=${e.start.replaceAll("-", "")}/${e.end.replaceAll("-", "")}&location=${encodeURIComponent(`${t(e.venue, locale)}, ${t(e.city, locale)}`)}`;

  return (
    <>
      <PageHeader title={t(e.title, locale)} intro={dateRange(e.start, e.end, locale)}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.events, path: "/events" }, { name: t(e.title, locale), path: `/events/${slug}` }]} />
      </PageHeader>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <dl className="grid gap-5 rounded-2xl border border-line bg-card p-6 sm:grid-cols-2">
          <div><dt className="text-sm text-ink-soft">{dict.events.dates}</dt><dd className="text-lg font-semibold">{dateRange(e.start, e.end, locale)}</dd><dd>{t(e.time, locale)}</dd></div>
          <div><dt className="text-sm text-ink-soft">{dict.events.venue}</dt><dd className="text-lg font-semibold">{t(e.venue, locale)}</dd><dd>{t(e.city, locale)}, {stateName}</dd></div>
          {e.organiser && <div><dt className="text-sm text-ink-soft">{dict.events.organiser}</dt><dd>{t(e.organiser, locale)}</dd></div>}
          {k && <div><dt className="text-sm text-ink-soft">{dict.nav.katha}</dt><dd><Link href={localePath(locale, `/katha/${k.slug}`)} className="text-brand underline">{t(k.name, locale)}</Link></dd></div>}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={calUrl} rel="noopener" className="btn btn-ghost">{locale === "hi" ? "कैलेंडर में जोड़ें" : "Add to calendar"}</a>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t(e.venue, "en")}, ${t(e.city, "en")}`)}`} rel="noopener" className="btn btn-ghost">{locale === "hi" ? "मानचित्र" : "Map"}</a>
          {e.liveUrl && <a href={e.liveUrl} rel="noopener" className="btn btn-primary">{dict.cta.watch}</a>}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: t(e.title, locale),
          startDate: `${e.start}T13:00:00+05:30`,
          endDate: `${e.end}T18:00:00+05:30`,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: e.liveUrl ? "https://schema.org/MixedEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
          isAccessibleForFree: true,
          url: abs(localePath(locale, `/events/${slug}`)),
          description: k ? t(k.summary, locale) : undefined,
          location: {
            "@type": "Place",
            name: t(e.venue, locale),
            address: { "@type": "PostalAddress", addressLocality: t(e.city, "en"), addressRegion: s ? t(s.name, "en") : undefined, addressCountry: "IN" },
          },
          performer: { "@id": `${SITE_URL}/#person`, "@type": "Person", name: t(p.name, "en") },
          organizer: { "@type": "Organization", name: e.organiser ? t(e.organiser, "en") : t(p.name, "en"), url: SITE_URL },
        }}
      />
    </>
  );
}
