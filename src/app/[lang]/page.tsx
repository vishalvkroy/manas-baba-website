import Link from "next/link";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getEventsSplit, getKathas, getProfile, getSeva, getStates, getVideos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/Section";
import { EventCard, KathaCard } from "@/components/Cards";
import { Lotus } from "@/components/Ornament";
import { VideoFacade } from "@/components/VideoFacade";

export async function generateMetadata() {
  const locale = await getLocale();
  const p = await getProfile();
  return pageMetadata({ locale, path: "/", description: t(p.shortBio, locale) });
}

export default async function Home() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const [p, kathas, { upcoming }, states, seva, videos] = await Promise.all([
    getProfile(), getKathas(), getEventsSplit(), getStates(), getSeva("gau"), getVideos(),
  ]);
  const stateName = (slug: string) => t(states.find((s) => s.slug === slug)?.name ?? { hi: slug }, locale);
  const words = t(p.name, locale).split(" ");

  return (
    <>
      {/* Hero: full-height on phones, headline revealed word by word with CSS only. */}
      <section className="grain relative overflow-hidden bg-paper-2">
        <div className="mx-auto grid md:min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-[1.1fr_.9fr]">
          <div className="text-center md:text-left">
            <p className="font-display text-xl text-brand">🙏 {dict.greeting}</p>
            <h1 className="h-display mt-3 text-accent">
              {words.map((w, i) => (
                <span key={i} className="hero-word" style={{ animationDelay: `${i * 90}ms` }}>{w}&nbsp;</span>
              ))}
            </h1>
            <p className="mt-4 text-xl text-ink-soft">{dict.home.heroLine}</p>
            <p className="mt-2 font-semibold text-gold">{dict.tagline}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link href={localePath(locale, "/contact#book")} className="btn btn-primary">{dict.cta.book}</Link>
              <Link href={localePath(locale, "/events")} className="btn btn-ghost">{dict.home.upcoming}</Link>
            </div>
          </div>
          {/* Portrait placeholder: swap for next/image with the real photo (priority, sizes). */}
          <figure className="relative mx-auto aspect-[4/5] w-full max-w-[15rem] sm:max-w-sm">
            <div className="absolute inset-0 rotate-3 rounded-[2rem] bg-brand/15" aria-hidden />
            <div className="relative flex h-full flex-col items-center justify-center rounded-[2rem] border-4 border-gold/60 bg-card text-gold shadow-xl">
              <Lotus className="h-24 w-40" />
              <figcaption className="mt-4 px-6 text-center text-ink-soft">{locale === "hi" ? "महाराज जी का चित्र" : "Maharaj ji's portrait"}</figcaption>
            </div>
          </figure>
        </div>
      </section>

      <Section id="upcoming" title={dict.home.upcoming}>
        {upcoming.length ? (
          <div className="grid gap-4 md:grid-cols-3">
            {upcoming.slice(0, 3).map((e) => <EventCard key={e.slug} e={e} locale={locale} stateName={stateName(e.state)} />)}
          </div>
        ) : (
          <p className="text-center text-ink-soft">{dict.events.none}</p>
        )}
        <p className="mt-8 text-center"><Link href={localePath(locale, "/events")} className="btn btn-ghost">{dict.cta.allEvents}</Link></p>
      </Section>

      <Section id="katha" title={dict.home.kathaTitle} tone="warm">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {kathas.map((k) => <KathaCard key={k.slug} k={k} locale={locale} />)}
        </div>
      </Section>

      <Section id="mission" title={dict.home.missionTitle}>
        <ol className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {p.mission.map((m, i) => (
            <li key={m.hi} className="reveal flex gap-4 rounded-2xl border border-line bg-card p-5">
              <span className="font-display text-3xl text-gold">{(i + 1).toLocaleString(locale === "hi" ? "hi-IN-u-nu-deva" : "en-IN")}</span>
              <span className="pt-1">{t(m, locale)}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="gau" title={dict.home.sevaTitle} tone="warm">
        <div className="grid gap-5 md:grid-cols-3">
          {seva.map((s) => (
            <Link key={s.slug} href={localePath(locale, `/gau-abhiyan#${s.slug}`)} className="reveal rounded-2xl border border-line bg-card p-6 transition-transform hover:-translate-y-1">
              <h3 className="font-display text-2xl text-accent">{t(s.name, locale)}</h3>
              <p className="mt-2 text-ink-soft">{t(s.summary, locale)}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section id="video" title={dict.home.videoTitle}>
        <div className="mx-auto max-w-3xl">
          <VideoFacade id={videos[0]?.youtubeId ?? ""} title={videos[0] ? t(videos[0].title, locale) : ""} soon={dict.media.soon} />
        </div>
      </Section>

      <section className="bg-brand text-brand-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-14 text-center">
          <p className="h-section">{dict.form.title}</p>
          <p className="max-w-xl opacity-90">{dict.form.intro}</p>
          <Link href={localePath(locale, "/contact#book")} className="btn bg-paper text-accent hover:bg-white">{dict.cta.book}</Link>
        </div>
      </section>
    </>
  );
}
