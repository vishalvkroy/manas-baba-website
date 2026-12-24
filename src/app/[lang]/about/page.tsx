import Image from "next/image";
import { meta } from "@/content/meta";
import { nameVariants, titles } from "@/content/data";
import { localePath, t } from "@/i18n/config";
import { photos } from "@/content/photos";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getProfile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Link from "@/components/Link";

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/about", ...meta.about[locale] });
}

export default async function About() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const p = await getProfile();
  return (
    <>
      <PageHeader title={t(p.name, locale)} intro={t(p.shortBio, locale)}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.about, path: "/about" }]} />
        <p className="mt-3 text-sm text-ink-soft">{locale === "hi" ? "अन्य नाम" : "Also known as"}: {nameVariants.slice(0, 6).join(" • ")}. <Link href={localePath(locale, "/guide/manas-ji-maharaj-kaun-hain")} className="underline hover:text-saffron">{locale === "hi" ? "कौन से मानस जी महाराज?" : "Which Manas Ji Maharaj?"}</Link></p>
      </PageHeader>
      <Section id="journey" title={locale === "hi" ? "जीवन परिचय एवं आध्यात्मिक यात्रा" : "Life and spiritual journey"}>
        <div className="mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <figure className="reveal mx-auto w-full max-w-sm lg:sticky lg:top-24">
            <div className="arch-card relative overflow-hidden border-2 border-gold/60 p-2">
              <Image
                src={photos.about.src} alt={t(photos.about.alt, locale)} placeholder="blur"
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 384px, 90vw"
                className="arch-card aspect-[3/4] w-full object-cover object-top"
              />
            </div>
          </figure>
          <div>
            <ol className="relative space-y-10 border-l-2 border-gold/50 pl-6">
              {p.bio.map((ch) => (
                <li key={ch.title.hi} className="reveal relative">
                  <span className="absolute -left-[33px] top-2 h-4 w-4 rounded-full border-2 border-gold bg-paper" aria-hidden />
                  <h3 className="font-display text-2xl text-accent">
                    {t(ch.title, locale)}{ch.year && <span className="ml-2 text-base text-gold-ink">{ch.year}</span>}
                  </h3>
                  {ch.paras.map((para) => <p key={para.hi} className="mt-3 text-lg leading-relaxed">{t(para, locale)}</p>)}
                </li>
              ))}
            </ol>
            <div className="mt-10 grid grid-cols-2 gap-3">
              {[photos.temple, photos.lakeside].map((ph) => (
                <figure key={ph.src.src} className="reveal">
                  <Image
                    src={ph.src} alt={t(ph.alt, locale)} placeholder="blur"
                    sizes="(min-width: 1024px) 280px, 45vw"
                    className="aspect-[3/4] w-full rounded-2xl object-cover"
                  />
                  <figcaption className="mt-2 text-sm text-ink-soft">{t(ph.alt, locale)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <Section id="honours" title={locale === "hi" ? "सम्मान एवं उपलब्धियाँ" : "Honours and recognition"}>
        <div className="mx-auto mb-8 max-w-4xl text-center">
          <h3 className="font-display text-2xl text-accent">{locale === "hi" ? "उपाधियाँ" : "Titles"}</h3>
          <p className="mt-2 text-ink-soft">{locale === "hi" ? "बाल व्यास मानस जी महाराज के नाम के साथ जुड़ी उपाधियाँ:" : "Titles that have been conferred on Bal Vyas Manas Ji Maharaj:"}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {titles.map((x) => <li key={x.en} className="rounded-full border border-gold/50 bg-card px-4 py-1.5 font-semibold text-accent">{t(x, locale)}</li>)}
          </ul>
        </div>
        <ul className="mx-auto grid max-w-4xl gap-4">
          {p.honours.map((h) => (
            <li key={h.hi} className="reveal flex gap-3 rounded-2xl border border-gold/40 bg-card p-5 text-lg"><span className="text-gold" aria-hidden>✦</span><span>{t(h, locale)}</span></li>
          ))}
        </ul>
      </Section>
      <Section id="mission" title={dict.home.missionTitle} tone="warm">
        <p className="reveal mx-auto mb-8 max-w-3xl text-center font-display text-2xl italic leading-snug text-accent">{t(p.aim, locale)}</p>
        <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {p.mission.map((m) => (
            <li key={m.hi} className="reveal rounded-2xl border border-line bg-card p-5"><span className="text-gold" aria-hidden>✦ </span>{t(m, locale)}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
