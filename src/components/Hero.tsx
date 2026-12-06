import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/photos";
import { localePath, t, type Locale } from "@/i18n/config";
import type { Katha, KathaEvent, Profile } from "@/content/types";
import { dateRange, dayMonth } from "@/lib/format";
import { Divider, FolioCorners } from "./Ornament";

const copy = {
  hi: {
    kicker: "श्रीमद्भागवत कथा • श्रीराम कथा • सत्संग",
    headline: "परम श्रद्धा, भक्ति और ज्ञान की दिव्य यात्रा",
    text: "श्रीमद्भागवत कथा एवं आध्यात्मिक विचारों के माध्यम से जीवन में भक्ति, ज्ञान और सद्भाव का संदेश।",
    events: "आगामी आयोजन देखें", journey: "जीवन यात्रा जानें", next: "अगली कथा",
  },
  en: {
    kicker: "Bhagwat Katha • Ram Katha • Satsang",
    headline: "A Journey Through Devotion, Wisdom & Sanatan Heritage",
    text: "A message of devotion, wisdom and harmony for everyday life, through Shrimad Bhagwat Katha and spiritual discourse.",
    events: "Explore Upcoming Events", journey: "Discover His Journey", next: "Next katha",
  },
} as const;

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

/** Editorial hero: name and promise on ivory, a large portrait in a manuscript frame, the next katha below. */
export function Hero({ locale, profile, next, katha, stateName }: {
  locale: Locale; profile: Profile; next?: KathaEvent; katha?: Katha; stateName?: string;
}) {
  const c = copy[locale];
  return (
    <section className="grain relative isolate overflow-hidden bg-paper">
      {/* Faint arch outline behind the portrait side, like a temple doorway drawn in the margin. */}
      <svg viewBox="0 0 400 520" className="pointer-events-none absolute -right-24 top-6 -z-10 hidden h-[115%] text-gold/25 lg:block" fill="none" stroke="currentColor" aria-hidden>
        <path d="M20 520V200C20 100 120 60 200 10C280 60 380 100 380 200V520" strokeWidth="1" />
        <path d="M44 520V206C44 118 132 82 200 38C268 82 356 118 356 206V520" strokeWidth=".6" />
      </svg>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-8 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24">
        <div className="text-center lg:text-left">
          <p className="kicker enter text-gold-ink" style={i(0)}>{c.kicker}</p>
          <h1 className="enter mt-5 font-display text-accent" style={i(1)}>
            <span className="block text-2xl text-gold-ink sm:text-3xl">{t(profile.name, locale).split(" ").slice(0, 2).join(" ")}</span>
            <span className="mt-1 block text-[clamp(2.8rem,1.6rem+5vw,5.2rem)] leading-[1.05]">{t(profile.name, locale).split(" ").slice(2).join(" ")}</span>
          </h1>
          <div className="enter mt-6" style={i(2)}><Divider className="justify-center lg:justify-start" /></div>
          <p className="enter mt-6 font-display text-2xl italic leading-snug text-ink sm:text-3xl" style={i(3)}>{c.headline}</p>
          <p className="enter prose-measure mx-auto mt-4 text-lg text-ink-soft lg:mx-0" style={i(4)}>{c.text}</p>
          <div className="enter mt-8 flex flex-wrap justify-center gap-3 lg:justify-start" style={i(5)}>
            <Link href={localePath(locale, "/events")} className="btn btn-primary">{c.events} <span className="arr" aria-hidden>→</span></Link>
            <Link href={localePath(locale, "/about")} className="btn btn-ghost">{c.journey}</Link>
          </div>

          {next && katha && (
            <Link href={localePath(locale, `/events/${next.slug}`)} className="ticket enter group mx-auto mt-10 flex max-w-lg items-stretch text-left lg:mx-0" style={i(6)}>
              <span className="flex w-20 shrink-0 flex-col items-center justify-center bg-accent text-paper">
                <span className="font-display text-3xl leading-none">{dayMonth(next.start, locale).day}</span>
                <span className="mt-1 text-sm">{dayMonth(next.start, locale).month}</span>
              </span>
              <span className="min-w-0 flex-1 px-4 py-3">
                <span className="kicker block text-gold-ink">{c.next}</span>
                <span className="block truncate font-display text-xl text-accent">{t(katha.name, locale)}</span>
                <span className="block truncate text-sm text-ink-soft">{dateRange(next.start, next.end, locale)} • {t(next.city, locale)}{stateName && `, ${stateName}`}</span>
              </span>
              <span className="arr hidden items-center px-4 text-xl text-brand sm:flex" aria-hidden>→</span>
            </Link>
          )}
        </div>

        <figure className="mx-auto w-full max-w-[17rem] sm:max-w-[22rem] lg:max-w-[26rem]">
          <div className="folio rounded-t-[999px] bg-card p-3 shadow-[0_30px_60px_-30px_rgb(84_43_42/.55)]">
            <FolioCorners />
            <div className="unveil overflow-hidden rounded-t-[999px]">
              {/* The LCP element: preloaded and served as AVIF/WebP at the frame's size. */}
              <Image
                src={photos.hero.src} alt={t(photos.hero.alt, locale)} priority fetchPriority="high"
                placeholder="blur" sizes="(min-width: 1024px) 416px, (min-width: 640px) 352px, 86vw"
                className="img-warm aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
            </div>
          </div>
          <figcaption className="mt-4 text-center font-display text-lg italic text-ink-soft">॥ मंगल भवन अमंगल हारी ॥</figcaption>
        </figure>
      </div>
    </section>
  );
}
