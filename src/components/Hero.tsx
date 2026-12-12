import Image from "next/image";
import Link from "@/components/Link";
import { photos } from "@/content/photos";
import { localePath, t, type Locale } from "@/i18n/config";
import type { Katha, KathaEvent, Profile } from "@/content/types";
import { dateRange, dayMonth } from "@/lib/format";
import { ARCH, ARCH_MASK, Diya, Divider, Mandala, Toran } from "./Ornament";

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
/** Marigold petals drifting down: position, delay and duration per petal. CSS only, off for reduced motion. */
const PETALS = [[6, 0, 13], [18, 5, 16], [31, 2, 12], [47, 8, 15], [62, 1, 14], [74, 6, 17], [86, 3, 13], [95, 9, 16]];

/**
 * Darshan hero: a sanctum lit by diyas under a marigold toran. The portrait sits in a jharokha arch
 * whose doors open on load, with a mandala halo that turns as the page scrolls. Symmetric, like a shrine.
 */
export function Hero({ locale, profile, next, katha, stateName }: {
  locale: Locale; profile: Profile; next?: KathaEvent; katha?: Katha; stateName?: string;
}) {
  const c = copy[locale];
  const name = t(profile.name, locale).split(" ");
  return (
    <section className="hero-sanctum relative isolate overflow-hidden text-paper">
      <Toran className="toran-drop absolute inset-x-0 top-0 z-10" id="toran-hero" />
      <div className="pointer-events-none absolute inset-0 -z-10 motion-reduce:hidden" aria-hidden>
        {PETALS.map(([left, delay, dur]) => (
          <span key={left} className="petal" style={{ left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${dur}s` }} />
        ))}
      </div>

      <div className="hero-fade mx-auto max-w-6xl px-4 pb-16 pt-20 text-center sm:pt-24 lg:pb-24">
        <p className="enter font-display text-lg text-gold-ink" style={i(0)} lang="hi">॥ मंगल भवन अमंगल हारी ॥</p>
        <h1 className="enter mt-3 font-display" style={i(1)}>
          <span className="block text-2xl text-gold-ink sm:text-3xl">{name.slice(0, 2).join(" ")}</span>
          <span className="mt-1 block text-[clamp(2.6rem,1.4rem+5vw,5rem)] leading-[1.08] text-paper">{name.slice(2).join(" ")}</span>
        </h1>
        <p className="kicker enter mt-4 text-gold-ink" style={i(2)}>{c.kicker}</p>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
          {/* The darshan: mandala halo, arch frame, opening doors, two diyas at the threshold. */}
          <figure className="hero-darshan relative mx-auto w-[min(72vw,19rem)] lg:order-2 lg:w-[22rem]">
            <div className="halo-scroll pointer-events-none absolute left-1/2 top-[42%] -z-10 w-[175%] -translate-x-1/2 -translate-y-1/2" aria-hidden>
              <Mandala className="halo-spin w-full text-gold/45" />
            </div>
            <div className="relative aspect-[300/380]">
              <div className="absolute inset-0 overflow-hidden" style={{ maskImage: ARCH_MASK, WebkitMaskImage: ARCH_MASK, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }}>
                <Image
                  src={photos.hero.src} alt={t(photos.hero.alt, locale)} priority fetchPriority="high" quality={60}
                  placeholder="blur" sizes="(min-width: 1024px) 352px, (min-width: 420px) 304px, 72vw"
                  className="img-warm h-full w-full object-cover object-[50%_18%]"
                />
                <span className="door door-l" aria-hidden /><span className="door door-r" aria-hidden />
              </div>
              <svg viewBox="-12 -12 324 404" preserveAspectRatio="none" className="pointer-events-none absolute -inset-[4%] h-[108%] w-[108%] text-gold" fill="none" stroke="currentColor" aria-hidden>
                <path d={ARCH} strokeWidth="1.6" vectorEffect="non-scaling-stroke" transform="translate(150 190) scale(1.035) translate(-150 -190)" />
                <path d={ARCH} strokeWidth=".8" opacity=".6" vectorEffect="non-scaling-stroke" />
                <path d="M150 -10l6 8-6 8-6-8Z" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <Diya className="absolute -bottom-3 -left-12 w-14 sm:-left-16 sm:w-16" />
            <Diya className="absolute -bottom-3 -right-12 w-14 sm:-right-16 sm:w-16" />
          </figure>

          <div className="lg:order-1 lg:text-right">
            <div className="enter" style={i(3)}><Divider className="justify-center lg:justify-end" /></div>
            <p className="enter mt-5 font-display text-2xl italic leading-snug sm:text-3xl" style={i(3)}>{c.headline}</p>
            <p className="enter mx-auto mt-4 max-w-md text-lg text-paper/80 lg:mr-0" style={i(4)}>{c.text}</p>
          </div>

          <div className="flex flex-col items-center gap-3 lg:order-3 lg:items-start">
            <div className="enter flex w-full max-w-xs flex-col gap-3" style={i(5)}>
              <Link href={localePath(locale, "/events")} className="btn btn-primary w-full">{c.events} <span className="arr" aria-hidden>→</span></Link>
              <Link href={localePath(locale, "/about")} className="btn btn-light w-full">{c.journey}</Link>
            </div>
            {next && katha && (
              <Link href={localePath(locale, `/events/${next.slug}`)} className="ticket enter group mt-4 flex w-full max-w-sm items-stretch text-left text-ink" style={i(6)}>
                <span className="flex w-18 shrink-0 flex-col items-center justify-center bg-accent text-paper">
                  <span className="font-display text-3xl leading-none">{dayMonth(next.start, locale).day}</span>
                  <span className="mt-1 text-sm">{dayMonth(next.start, locale).month}</span>
                </span>
                <span className="min-w-0 flex-1 px-4 py-3">
                  <span className="kicker block text-gold-ink">{c.next}</span>
                  <span className="block truncate font-display text-xl text-accent">{t(katha.name, locale)}</span>
                  <span className="block truncate text-sm text-ink-soft">{dateRange(next.start, next.end, locale)} • {t(next.city, locale)}{stateName && `, ${stateName}`}</span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
