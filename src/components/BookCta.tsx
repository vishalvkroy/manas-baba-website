import Link from "@/components/Link";
import { localePath, type Locale } from "@/i18n/config";
import { guideCopy } from "@/content/guides";
import { Divider } from "./Ornament";

/** Closing call to action on guides and city pages: every informational page leads to the booking page. */
export function BookCta({ locale }: { locale: Locale }) {
  const c = guideCopy[locale];
  return (
    <section className="bg-paper-2 grain">
      <div className="mx-auto max-w-3xl px-4 py-14 text-center">
        <h2 className="h-section text-accent">{c.cta}</h2>
        <div className="mt-3"><Divider /></div>
        <p className="mt-4 text-lg text-ink-soft">{c.ctaText}</p>
        <Link href={localePath(locale, "/katha-aayojan")} className="btn btn-primary mt-6">{c.book} <span className="arr" aria-hidden>→</span></Link>
      </div>
    </section>
  );
}
