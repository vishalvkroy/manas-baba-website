import Link from "@/components/Link";
import { localePath, t, type Locale } from "@/i18n/config";
import type { Profile } from "@/content/types";

/** Byline shown under every guide and article: who publishes it, and when it was last checked. */
export function Byline({ p, locale, children }: { p: Profile; locale: Locale; children: React.ReactNode }) {
  return (
    <p className="mb-10 text-sm text-ink-soft">
      {locale === "hi" ? "प्रस्तुति" : "From"}: <Link href={localePath(locale, "/about")} className="font-semibold text-accent hover:text-brand">{t(p.name, locale)}</Link>
      {locale === "hi" ? " (आधिकारिक वेबसाइट)" : " (official website)"} · {children}
    </p>
  );
}

/** Closing note on every guide and article, so each one says whose site and kathas it belongs to. */
export function AuthorBox({ p, locale }: { p: Profile; locale: Locale }) {
  return (
    <section className="rounded-2xl border border-gold/50 bg-paper-2 p-6">
      <h2 className="font-display text-2xl text-accent">{t(p.name, locale)}</h2>
      <p className="mt-3 text-base">{t(p.shortBio, locale)}</p>
      <p className="mt-4 flex flex-wrap gap-2 text-base">
        <Link href={localePath(locale, "/about")} className="inline-block rounded-full border border-gold/50 bg-card px-4 py-1.5 hover:border-brand hover:text-brand">{locale === "hi" ? "महाराज जी का परिचय" : "About Maharaj ji"} →</Link>
        <Link href={localePath(locale, "/events")} className="inline-block rounded-full border border-gold/50 bg-card px-4 py-1.5 hover:border-brand hover:text-brand">{locale === "hi" ? "उनकी कथाएँ देखें" : "Watch his kathas"} →</Link>
        <Link href={localePath(locale, "/katha-aayojan")} className="inline-block rounded-full border border-gold/50 bg-card px-4 py-1.5 hover:border-brand hover:text-brand">{locale === "hi" ? "कथा हेतु संपर्क" : "Book a katha"} →</Link>
      </p>
    </section>
  );
}
