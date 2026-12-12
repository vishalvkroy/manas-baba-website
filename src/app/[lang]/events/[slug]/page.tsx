import Image from "next/image";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getAllEvents, getEvent, getGallery, getKatha, getMessages, getProfile, getState, getVideos } from "@/lib/content";
import { clock, dateRange, daysBetween, prettyPhone, weekday } from "@/lib/format";
import { photos } from "@/content/photos";
import { abs, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { Divider, Eyebrow } from "@/components/Ornament";
import { EventCountdown } from "@/components/EventCountdown";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { MessageBlock } from "@/components/MessageBlock";
import { VideoFacade } from "@/components/VideoFacade";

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

type IconName = "calendar" | "clock" | "pin" | "phone" | "chat" | "users" | "share" | "plus" | "route";
const paths: Record<IconName, React.ReactNode> = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  pin: <><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" /><circle cx="12" cy="9" r="2.5" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  chat: <path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21Z" />,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" /></>,
  share: <><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" /></>,
  plus: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M12 10v7M8.5 13.5h7M16 3v4M8 3v4" /></>,
  route: <><circle cx="6" cy="19" r="2.5" /><circle cx="18" cy="5" r="2.5" /><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5" /></>,
};
const Icon = ({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>
);

export default async function EventPage({ params }: PageProps<"/[lang]/events/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const e = await getEvent(slug);
  if (!e) notFound();
  const dict = getDictionary(locale);
  const d = dict.events;
  const [k, s, p, allMessages, gallery, videos] = await Promise.all([getKatha(e.katha), getState(e.state), getProfile(), getMessages(), getGallery(), getVideos()]);
  const messages = allMessages.filter((m) => m.eventSlug === e.slug);
  const eventPhotos = gallery.filter((ph) => ph.eventSlug === e.slug);
  const recordings = [
    ...(e.recordings ?? []).map((id, i) => ({ youtubeId: id, title: { hi: `${t(e.title, "hi")} · भाग ${i + 1}`, en: `${t(e.title, "en")} · Part ${i + 1}` } })),
    ...videos.filter((v) => v.eventSlug === e.slug && !e.recordings?.includes(v.youtubeId)),
  ];
  const lx = locale === "hi"
    ? { photos: "आयोजन की झलकियाँ", recordings: "कथा की रिकॉर्डिंग", travel: "यात्रा एवं ठहराव", live: "लाइव प्रसारण", liveText: "कथा का सीधा प्रसारण यहाँ देखें।" }
    : { photos: "Photos from this katha", recordings: "Recordings", travel: "Travel and stay", live: "Live stream", liveText: "Watch the katha live online." };
  const stateName = s ? t(s.name, locale) : e.state;
  const title = t(e.title, locale);
  const where = `${t(e.venue, locale)}, ${t(e.city, locale)}`;
  const url = abs(localePath(locale, `/events/${slug}`));
  // Google Calendar treats an all-day end date as exclusive, so pass the day after the last day.
  const calEnd = new Date(Date.parse(`${e.end}T00:00:00Z`) + 864e5).toISOString().slice(0, 10).replaceAll("-", "");
  const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${e.start.replaceAll("-", "")}/${calEnd}&location=${encodeURIComponent(where)}&details=${encodeURIComponent(url)}`;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t(e.venue, "en")}, ${t(e.city, "en")}, ${s ? t(s.name, "en") : ""}`)}`;
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${title}\n${dateRange(e.start, e.end, locale)} • ${where}\n${url}`)}`;
  const firstSession = `${e.start}T${e.startTime ?? "13:00"}:00+05:30`;
  const lastSession = `${e.end}T19:00:00+05:30`;

  // Day-by-day plan: one-day items (e.g. kalash yatra) on their date, daily items on every day, in time order.
  const days = e.programme
    ? daysBetween(e.start, e.end).map((iso) => ({
        iso,
        items: e.programme!.filter((x) => !x.on || x.on === iso).sort((a, b) => (a.at ?? "00:00").localeCompare(b.at ?? "00:00")),
        special: e.programme!.some((x) => x.on === iso),
      }))
    : [];

  const cta = "btn gap-2";
  return (
    <>
      {/* Hero */}
      <section className="section-dark relative isolate overflow-hidden text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-8 sm:pt-12 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div>
            <div className="[&_a]:text-paper/70 [&_a:hover]:text-gold [&_nav]:text-paper/60 lg:[&_ol]:justify-start">
              <Breadcrumbs locale={locale} items={[{ name: dict.nav.events, path: "/events" }, { name: title, path: `/events/${slug}` }]} />
            </div>
            <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {e.featured && <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-ink">{d.featured}</span>}
              {k && <span className="rounded-full border border-gold/50 px-3 py-1 text-xs font-semibold text-gold">{t(k.name, locale)}</span>}
            </div>
            <h1 className="h-display mt-4 text-center lg:text-left">{title}</h1>
            {e.summary && <p className="mt-4 text-center text-lg text-paper/80 lg:text-left">{t(e.summary, locale)}</p>}

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <span className="text-gold"><Icon name="calendar" /></span>
                <span><span className="block font-semibold">{dateRange(e.start, e.end, locale)}</span><span className="text-sm text-paper/70">{daysBetween(e.start, e.end).length} {d.units.d}</span></span>
              </li>
              <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <span className="text-gold"><Icon name="clock" /></span>
                <span className="font-semibold">{t(e.time, locale)}</span>
              </li>
              <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3 sm:col-span-2">
                <span className="text-gold"><Icon name="pin" /></span>
                <span><span className="block font-semibold">{t(e.venue, locale)}</span><span className="text-sm text-paper/70">{t(e.city, locale)}, {stateName}</span></span>
              </li>
            </ul>

            <div className="mt-7 flex justify-center lg:justify-start">
              <EventCountdown start={firstSession} end={lastSession} labels={{ startsIn: d.startsIn, live: d.live, ended: d.ended, units: d.units }} />
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              {!e.recordings && <a href={calUrl} rel="noopener" className={`${cta} btn-primary`}><Icon name="plus" />{d.addCalendar}</a>}
              <a href={mapUrl} rel="noopener" className={`${cta} border-[1.5px] border-gold/70 text-paper hover:bg-white/10`}><Icon name="route" />{d.directions}</a>
              {e.liveUrl && <a href={e.liveUrl} rel="noopener" className={`${cta} btn-primary`}>{dict.cta.watch}</a>}
            </div>
          </div>

          {e.poster && (
            <figure className="mx-auto w-full max-w-xl">
              <a href={e.poster.src.src} className="group block rounded-2xl border border-gold/50 bg-black/20 p-2 shadow-2xl lg:rotate-1 lg:transition-transform lg:hover:rotate-0">
                <Image src={e.poster.src} alt={t(e.poster.alt, locale)} placeholder="blur" priority fetchPriority="high" sizes="(min-width: 1024px) 520px, 100vw" className="h-auto w-full rounded-xl" />
              </a>
              <figcaption className="mt-3 text-center text-sm text-paper/70">
                <a href={e.poster.src.src} className="hover:text-gold">{d.fullPoster} ↗</a>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-16">
          {messages.map((m) => <MessageBlock key={m.id} m={m} locale={locale} eventLink={false} />)}

          {/* Schedule */}
          {days.length > 0 && (
            <section aria-labelledby="schedule-h">
              <Eyebrow className="justify-start">{d.programme}</Eyebrow>
              <h2 id="schedule-h" className="h-section mt-2 text-accent">{d.schedule}</h2>
              <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                {days.map((day, i) => (
                  <li key={day.iso} className={`rounded-2xl border bg-card p-5 ${day.special ? "border-gold shadow-md sm:col-span-2" : "border-line"}`}>
                    <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
                      <span className="font-display text-xl text-accent">{d.day} {(i + 1).toLocaleString(locale === "hi" ? "hi-IN" : "en-IN")}</span>
                      <span className="text-sm font-semibold text-ink-soft">{weekday(day.iso, locale)}, {dateRange(day.iso, day.iso, locale)}</span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {day.items.map((x) => (
                        <li key={x.what.hi} className="grid grid-cols-[5.5rem_1fr] gap-3">
                          <span className="pt-0.5 text-sm font-semibold text-brand">{x.at ? clock(x.at, locale) : <span className="text-gold" aria-hidden>✦</span>}</span>
                          <span className={x.on ? "font-semibold text-accent" : ""}>{t(x.what, locale)}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-center font-display text-lg text-gold">{d.allWelcome}</p>
            </section>
          )}

          {/* Featuring */}
          <section aria-labelledby="featuring-h">
            <Eyebrow className="justify-start">{d.featuring}</Eyebrow>
            <h2 id="featuring-h" className="sr-only">{d.featuring}</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              <li>
                <Link href={localePath(locale, "/about")} className="group flex items-center gap-4 rounded-2xl border border-line bg-card p-4 transition-shadow hover:shadow-lg">
                  <Image src={photos.hero.src} alt={t(photos.hero.alt, locale)} placeholder="blur" sizes="96px" className="arch-card h-28 w-24 shrink-0 object-cover object-top" />
                  <span>
                    <span className="block text-sm font-semibold text-brand">{d.speaker}</span>
                    <span className="block font-display text-xl group-hover:text-brand">{t(p.name, locale)}</span>
                    {k && <span className="block text-sm text-ink-soft">{t(k.name, locale)}</span>}
                  </span>
                </Link>
              </li>
              {e.guests?.map((g) => (
                <li key={g.name.hi} className="flex items-center gap-4 rounded-2xl border border-line bg-card p-4">
                  <span className="arch-card grid h-28 w-24 shrink-0 place-items-center bg-paper-2 font-display text-4xl text-accent" aria-hidden>{t(g.name, locale).charAt(0)}</span>
                  <span>
                    <span className="block text-sm font-semibold text-brand">{d.guests}</span>
                    <span className="block font-display text-xl">{t(g.name, locale)}</span>
                    <span className="block text-sm text-ink-soft">{t(g.role, locale)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* About the katha */}
          {k && (
            <section aria-labelledby="about-h">
              <Eyebrow className="justify-start">{d.about}</Eyebrow>
              <h2 id="about-h" className="h-section mt-2 text-accent">{t(k.name, locale)}</h2>
              <p className="mt-4 text-lg text-ink-soft">{t(k.summary, locale)}</p>
              <Link href={localePath(locale, `/katha/${k.slug}`)} className="mt-4 inline-block font-semibold text-brand underline">{dict.cta.details} →</Link>
            </section>
          )}

          {/* Live stream and recordings */}
          {(e.liveUrl || recordings.length > 0) && (
            <section aria-labelledby="rec-h">
              <Eyebrow className="justify-start">{e.liveUrl ? lx.live : lx.recordings}</Eyebrow>
              <h2 id="rec-h" className="h-section mt-2 text-accent">{recordings.length ? lx.recordings : lx.live}</h2>
              {e.liveUrl && <p className="mt-3 text-ink-soft">{lx.liveText} <a href={e.liveUrl} rel="noopener" className="link-arrow">{dict.cta.watch} <span className="arr" aria-hidden>→</span></a></p>}
              {recordings.length > 0 && (
                <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                  {recordings.map((v) => (
                    <li key={v.youtubeId}>
                      <VideoFacade id={v.youtubeId} title={t(v.title, locale)} soon={dict.media.soon} />
                      <p className="mt-2 font-semibold">{t(v.title, locale)}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* Photo gallery */}
          {eventPhotos.length > 0 && (
            <section aria-labelledby="photos-h">
              <h2 id="photos-h" className="h-section text-accent">{lx.photos}</h2>
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {eventPhotos.map((ph) => (
                  <li key={ph.src.src} className="overflow-hidden rounded-sm">
                    <a href={ph.src.src} className="group block">
                      <Image src={ph.src} alt={t(ph.alt, locale)} placeholder="blur" sizes="(min-width: 640px) 240px, 45vw" className="zoom-img img-warm aspect-square w-full object-cover" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Sticky details card */}
        <aside className="order-first lg:order-none lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
            <h2 className="bg-accent px-6 py-4 font-display text-xl text-paper">{d.details}</h2>
            <dl className="divide-y divide-line px-6">
              {[
                ["calendar", d.dates, dateRange(e.start, e.end, locale)],
                ["clock", d.timing, e.programme?.filter((x) => x.at).map((x) => `${clock(x.at!, locale)}: ${t(x.what, locale)}`).join(" • ") || t(e.time, locale)],
                ["pin", d.venue, `${where}, ${stateName}`],
                ...(e.organiser ? [["users", d.organiser, t(e.organiser, locale)] as const] : []),
                ...(e.travel ? [["route", lx.travel, t(e.travel, locale)] as const] : []),
              ].map(([icon, label, value]) => (
                <div key={label} className="flex gap-3 py-4">
                  <span className="mt-0.5 text-brand"><Icon name={icon as IconName} /></span>
                  <div><dt className="text-sm text-ink-soft">{label}</dt><dd className="font-semibold">{value}</dd></div>
                </div>
              ))}
            </dl>
            <div className="space-y-3 border-t border-line bg-paper-2/50 p-6">
              {e.contact && (
                <>
                  <p className="text-sm text-ink-soft">{d.enquiry}</p>
                  <a href={`tel:+${e.contact}`} className={`${cta} btn-primary w-full justify-center`}><Icon name="phone" />{prettyPhone(e.contact)}</a>
                  <a href={`https://wa.me/${e.contact}`} rel="noopener" className={`${cta} btn-ghost w-full justify-center`}><Icon name="chat" />{dict.cta.whatsapp}</a>
                </>
              )}
              <a href={shareUrl} rel="noopener" className="flex items-center justify-center gap-2 pt-1 text-sm font-semibold text-brand hover:underline"><Icon name="share" className="h-4 w-4" />{d.share}</a>
            </div>
          </div>
        </aside>
      </div>

      {/* Host a katha */}
      <section className="bg-paper-2 grain">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center">
          <h2 className="h-section text-accent">{d.host}</h2>
          <div className="mt-3"><Divider /></div>
          <p className="mt-4 text-lg text-ink-soft">{d.hostText}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={localePath(locale, "/katha-aayojan#book")} className="btn btn-primary">{dict.cta.book}</Link>
            <Link href={localePath(locale, "/events")} className="btn btn-ghost">{dict.cta.allEvents}</Link>
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: title,
          startDate: firstSession,
          endDate: lastSession,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: e.liveUrl ? "https://schema.org/MixedEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
          isAccessibleForFree: true,
          url,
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
