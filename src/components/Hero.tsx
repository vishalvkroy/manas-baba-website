import Link from "next/link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import type { Katha, KathaEvent, Profile } from "@/content/types";
import { dateRange, dayMonth } from "@/lib/format";
import { Lotus } from "./Ornament";

/** Ogee arch of a temple jharokha. One path drives the frame, the inner rule and the photo mask. */
const ARCH = "M0 380V150C0 72 88 44 150 0C212 44 300 72 300 150V380Z";
const MASK = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 380' preserveAspectRatio='none'><path d='${ARCH}'/></svg>`)}")`;

/** 24-petal mandala, drawn once on the server. */
function Mandala({ className }: { className: string }) {
  const petals = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth=".5">
      <circle r="98" /><circle r="92" strokeDasharray="1 3" /><circle r="62" /><circle r="40" strokeDasharray="2 2" />
      {petals.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0-62C8-72 8-84 0-92C-8-84-8-72 0-62Z" />
          <path d="M0-40C5-46 5-54 0-60C-5-54-5-46 0-40Z" />
        </g>
      ))}
    </svg>
  );
}

export function Hero({ locale, profile, next, katha, stateName, ribbon }: {
  locale: Locale; profile: Profile; next?: KathaEvent; katha?: Katha; stateName?: string; ribbon: string[];
}) {
  const dict = getDictionary(locale);
  const [first, ...rest] = t(profile.name, locale).split(" ");
  // "बाल व्यास" / "Bal Vyas" sits above the main name.
  const lead = [first, rest[0]].join(" ");
  const main = rest.slice(1).join(" ");

  return (
    <section className="hero relative isolate overflow-hidden text-paper">
      {/* Saffron dusk glow behind the arch, pure CSS gradients. */}
      <div className="hero-glow absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pt-8 pb-10 text-center sm:pt-12">
        <p className="hero-verse font-display text-gold">॥ मंगल भवन अमंगल हारी ॥</p>

        <div className="hero-arch relative mt-6 w-[min(64vw,330px)]">
          <div className="hero-mandala absolute left-1/2 top-[42%] -z-10 w-[190%] -translate-x-1/2 -translate-y-1/2">
            <Mandala className="mandala-spin w-full text-gold/35" />
          </div>
          {/* Portrait slot: replace the inner div with <Image priority sizes="330px" className="object-cover"> */}
          <div className="relative aspect-[300/380]">
            <div className="hero-photo absolute inset-[6%_6%_0]" style={{ maskImage: MASK, WebkitMaskImage: MASK }}>
              <div className="flex h-full flex-col items-center justify-center gap-3 text-gold">
                <Lotus className="h-20 w-32" />
                <span className="px-8 text-sm text-paper/70">{locale === "hi" ? "महाराज जी का चित्र" : "Maharaj ji's portrait"}</span>
              </div>
            </div>
            <svg viewBox="0 0 300 380" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-gold" fill="none" stroke="currentColor" aria-hidden>
              <path d={ARCH} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              <path d={ARCH} strokeWidth="1" vectorEffect="non-scaling-stroke" transform="translate(18 22) scale(.88 .94)" opacity=".6" />
              <circle cx="150" cy="-2" r="6" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* The name breaks out of the arch: it overlaps the frame's base. */}
        <h1 className="hero-title relative -mt-14 sm:-mt-20">
          <span className="block font-display text-2xl text-gold sm:text-3xl"><span className="hero-word">{lead}</span></span>
          <span className="hero-name block font-display"><span className="hero-word" style={{ animationDelay: "120ms" }}>{main}</span></span>
        </h1>

        <p className="mt-3 flex items-center gap-3 text-base text-paper/85 sm:text-lg">
          <span className="h-px w-8 bg-gold/60" aria-hidden />{dict.home.heroLine}<span className="h-px w-8 bg-gold/60" aria-hidden />
        </p>

        {next && katha && (
          <Link href={localePath(locale, `/events/${next.slug}`)} className="ticket group mt-8 flex w-full max-w-xl items-stretch text-left text-ink">
            <span className="flex w-20 shrink-0 flex-col items-center justify-center bg-brand text-brand-ink">
              <span className="text-3xl font-semibold leading-none">{dayMonth(next.start, locale).day}</span>
              <span className="text-sm">{dayMonth(next.start, locale).month}</span>
            </span>
            <span className="min-w-0 flex-1 border-l-2 border-dashed border-line px-4 py-3">
              <span className="block text-xs font-semibold text-brand">{locale === "hi" ? "अगली कथा" : "Next katha"}</span>
              <span className="block truncate font-display text-xl">{t(katha.name, locale)}</span>
              <span className="block truncate text-sm text-ink-soft">{dateRange(next.start, next.end, locale)} • {t(next.city, locale)}{stateName && `, ${stateName}`}</span>
            </span>
            <span className="hidden items-center px-4 text-2xl text-brand transition-transform group-hover:translate-x-1 sm:flex" aria-hidden>→</span>
          </Link>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={localePath(locale, "/contact#book")} className="btn btn-primary">{dict.cta.book}</Link>
          <Link href={localePath(locale, "/about")} className="btn border-[1.5px] border-gold/70 text-paper hover:bg-white/10">{dict.nav.about}</Link>
        </div>
      </div>

      {/* Ribbon of what Maharaj ji does; duplicated once so the CSS loop is seamless. */}
      <div className="ribbon border-y border-gold/40 bg-brand/90 py-2.5 text-brand-ink" aria-hidden>
        <div className="marquee flex w-max gap-8 font-display text-lg">
          {[...ribbon, ...ribbon].map((r, i) => (
            <span key={i} className="flex items-center gap-8">{r}<span className="text-gold">✦</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
