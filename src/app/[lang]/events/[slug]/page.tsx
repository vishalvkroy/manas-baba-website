import Image from "next/image";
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
    image: e.poster?.src.src,
  });
}

export default async function EventPage({ params }: PageProps<"/[lang]/events/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const e = await getEvent(slug);
  if (!e) notFound();
  const dict = getDictionary(locale);
  const [k, s, p] = await Promise.all([getKatha(e.katha), getState(e.state), getProfile()]);
  const stateName = s ? t(s.name, locale) : e.state;
  // Google Calendar treats an all-day end date as exclusive, so pass the day after the last day.
  const calEnd = new Date(Date.parse(`${e.end}T00:00:00Z`) + 864e5).toISOString().slice(0, 10).replaceAll("-", "");
  const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(t(e.title, locale))}&dates=${e.start.replaceAll("-", "")}/${calEnd}&location=${encodeURIComponent(`${t(e.venue, locale)}, ${t(e.city, locale)}`)}`;

  return (
    <>
      <PageHeader title={t(e.title, locale)} intro={dateRange(e.start, e.end, locale)}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.events, path: "/events" }, { name: t(e.title, locale), path: `/events/${slug}` }]} />
      </PageHeader>
      <div className="mx-auto max-w-4xl px-4 py-14">
        {e.summary && <p className="mx-auto mb-10 max-w-3xl text-center text-lg text-ink-soft">{t(e.summary, locale)}</p>}
        {e.poster && (
          <figure className="mb-10">
            <a href={e.poster.src.src} className="block rounded-2xl border border-gold/50 bg-card p-2 shadow-xl">
              <Image src={e.poster.src} alt={t(e.poster.alt, locale)} placeholder="blur" priority sizes="(min-width: 896px) 864px, 100vw" className="h-auto w-full rounded-xl" />
            </a>
            <figcaption className="mt-3 text-center text-sm text-ink-soft">
              {dict.events.poster} • <a href={e.poster.src.src} className="text-brand underline">{dict.events.fullPoster}</a>
            </figcaption>
          </figure>
        )}
        <dl className="grid gap-5 rounded-2xl border border-line bg-card p-6 sm:grid-cols-2">
          <div><dt className="text-sm text-ink-soft">{dict.events.dates}</dt><dd className="text-lg font-semibold">{dateRange(e.start, e.end, locale)}</dd><dd>{t(e.time, locale)}</dd></div>
          <div><dt className="text-sm text-ink-soft">{dict.events.venue}</dt><dd className="text-lg font-semibold">{t(e.venue, locale)}</dd><dd>{t(e.city, locale)}, {stateName}</dd></div>
          <div><dt className="text-sm text-ink-soft">{dict.events.speaker}</dt><dd className="text-lg font-semibold">{t(p.name, locale)}</dd></div>
          {e.guests?.map((g) => (
            <div key={g.name.hi}><dt className="text-sm text-ink-soft">{dict.events.guests}</dt><dd className="text-lg font-semibold">{t(g.name, locale)}</dd><dd>{t(g.role, locale)}</dd></div>
          ))}
          {e.organiser && <div><dt className="text-sm text-ink-soft">{dict.events.organiser}</dt><dd>{t(e.organiser, locale)}</dd></div>}
          {k && <div><dt className="text-sm text-ink-soft">{dict.nav.katha}</dt><dd><Link href={localePath(locale, `/katha/${k.slug}`)} className="text-brand underline">{t(k.name, locale)}</Link></dd></div>}
        </dl>
        {e.programme && (
          <section aria-labelledby="programme-h" className="mt-10">
            <h2 id="programme-h" className="h-section text-center text-accent">{dict.events.programme}</h2>
            <ol className="mx-auto mt-6 max-w-2xl divide-y divide-line rounded-2xl border border-line bg-card">
              {e.programme.map((item) => (
                <li key={item.what.hi} className="grid gap-1 px-6 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <span className="font-semibold text-brand">{t(item.when, locale)}</span>
                  <span className="font-display text-xl">{t(item.what, locale)}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-center font-display text-lg text-gold">{dict.events.allWelcome}</p>
          </section>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {e.contact && <a href={`tel:+${e.contact}`} className="btn btn-primary">{dict.cta.call} {e.contact.replace(/^91/, "")}</a>}
          {e.contact && <a href={`https://wa.me/${e.contact}`} rel="noopener" className="btn btn-ghost">{dict.cta.whatsapp}</a>}
          <a href={calUrl} rel="noopener" className="btn btn-ghost">{dict.events.addCalendar}</a>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t(e.venue, "en")}, ${t(e.city, "en")}, ${s ? t(s.name, "en") : ""}`)}`} rel="noopener" className="btn btn-ghost">{dict.events.map}</a>
          {e.liveUrl && <a href={e.liveUrl} rel="noopener" className="btn btn-primary">{dict.cta.watch}</a>}
        </div>
        {e.contact && <p className="mt-4 text-center text-sm text-ink-soft">{dict.events.enquiry}: {e.organiser && t(e.organiser, locale)}</p>}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: t(e.title, locale),
          startDate: `${e.start}T${e.startTime ?? "13:00"}:00+05:30`,
          endDate: `${e.end}T18:00:00+05:30`,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: e.liveUrl ? "https://schema.org/MixedEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
          isAccessibleForFree: true,
          url: abs(localePath(locale, `/events/${slug}`)),
          description: e.summary ? t(e.summary, locale) : k ? t(k.summary, locale) : undefined,
          image: e.poster ? abs(e.poster.src.src) : undefined,
          location: {
            "@type": "Place",
            name: t(e.venue, locale),
            address: { "@type": "PostalAddress", addressLocality: t(e.city, "en"), addressRegion: s ? t(s.name, "en") : undefined, addressCountry: "IN" },
          },
          performer: { "@id": `${SITE_URL}/#person`, "@type": "Person", name: t(p.name, "en") },
          organizer: e.organiser
            ? { "@type": "Organization", name: t(e.organiser, "en"), ...(e.contact && { telephone: `+${e.contact}` }) }
            : { "@type": "Organization", name: t(p.name, "en"), url: SITE_URL },
        }}
      />
    </>
  );
}
