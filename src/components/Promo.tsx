import Image from "next/image";
import Link from "next/link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import type { KathaEvent, Promo } from "@/content/types";
import { prettyPhone } from "@/lib/format";
import { FeaturedEvent } from "./FeaturedEvent";
import { Eyebrow, Mandala } from "./Ornament";

/** Where a banner leads: its event's page, else its own link (web page or tel:). */
const promoHref = (p: Promo, locale: Locale) =>
  p.eventSlug ? localePath(locale, `/events/${p.eventSlug}`) : p.link;

/** Internal paths use client navigation; web and tel: links are plain anchors. */
function PromoLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return href.startsWith("/")
    ? <Link href={href} className={className}>{children}</Link>
    : <a href={href} rel={href.startsWith("http") ? "noopener" : undefined} className={className}>{children}</a>;
}

/**
 * The big spotlight chosen in the Studio. A banner about an event reuses the event spotlight
 * (poster, dates, programme, call button) under the banner's own heading; any other banner
 * shows its poster beside the heading, line and button. Server-rendered, no client JS.
 */
export function Spotlight({ spot, locale, stateName }: {
  spot: { promo?: Promo; event?: KathaEvent }; locale: Locale; stateName: (slug: string) => string;
}) {
  const { promo, event } = spot;
  if (event) {
    return (
      <FeaturedEvent
        e={event} locale={locale} stateName={stateName(event.state)}
        eyebrow={promo && t(promo.title, locale)} note={promo?.text && t(promo.text, locale)}
      />
    );
  }
  if (!promo) return null;

  const dict = getDictionary(locale);
  const href = promoHref(promo, locale);
  const cta = href?.startsWith("tel:") ? `${dict.cta.call} ${prettyPhone(href.slice(4))}` : dict.cta.details;
  return (
    <section aria-labelledby={`${promo.id}-h`} className="section-dark relative isolate overflow-hidden text-paper">
      <Mandala className="mandala-spin pointer-events-none absolute -left-48 top-1/2 -z-10 w-[40rem] -translate-y-1/2 text-gold/10" />
      <div className={`mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 ${promo.image ? "lg:grid-cols-[1.15fr_1fr] lg:gap-14" : "max-w-3xl text-center"}`}>
        {promo.image && (
          <div className="reveal rounded-2xl border border-gold/50 bg-black/20 p-2 shadow-2xl">
            <Image src={promo.image} alt={t(promo.title, locale)} placeholder="blur" sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full rounded-xl" />
          </div>
        )}
        <div className={`reveal text-center ${promo.image ? "lg:text-left" : ""}`}>
          <Eyebrow className={promo.image ? "lg:justify-start" : ""}>{dict.events.featured}</Eyebrow>
          <h2 id={`${promo.id}-h`} className="h-section mt-3 text-paper">{t(promo.title, locale)}</h2>
          {promo.text && <p className="mt-4 text-lg text-paper/80">{t(promo.text, locale)}</p>}
          {href && (
            <div className="mt-8">
              <PromoLink href={href} className="btn btn-primary">{cta} →</PromoLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Thin announcement strip above the header on every page: the top live "strip" banner. */
export function AnnouncementBar({ promo, locale }: { promo?: Promo; locale: Locale }) {
  if (!promo) return null;
  const href = promoHref(promo, locale);
  const text = (
    <>
      <span className="truncate">{t(promo.title, locale)}</span>
      {href && <span aria-hidden className="shrink-0 transition-transform group-hover:translate-x-0.5">→</span>}
    </>
  );
  const cls = "group mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-sm font-semibold sm:text-base";
  return (
    <aside aria-label={locale === "hi" ? "सूचना" : "Announcement"} className="bg-brand text-brand-ink">
      {href ? <PromoLink href={href} className={`${cls} hover:underline`}>{text}</PromoLink> : <p className={cls}>{text}</p>}
    </aside>
  );
}

/** Red bar above the header while a katha is streaming; takes the strip's place. */
export function LiveBar({ e, locale }: { e: KathaEvent; locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <aside aria-label={dict.events.liveNow} className="bg-red-700 text-white">
      <a href={e.liveUrl} rel="noopener" className="group mx-auto flex max-w-6xl items-center justify-center gap-2.5 px-4 py-2 text-sm font-semibold sm:text-base">
        <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
        </span>
        <span className="shrink-0 uppercase tracking-wide">{dict.events.liveNow}</span>
        <span className="truncate font-normal">{t(e.title, locale)}</span>
        <span className="shrink-0 rounded-full bg-white px-3 py-0.5 text-red-700 group-hover:bg-red-50">{dict.cta.watch} →</span>
      </a>
    </aside>
  );
}
