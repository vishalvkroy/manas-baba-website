import Image from "next/image";
import Link from "next/link";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { UpiDonate } from "@/components/UpiDonate";
import { getKathas, getProfile, getSpotlight, getStates } from "@/lib/content";
import { dateRange, prettyPhone } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingForm } from "@/components/BookingForm";

export async function generateMetadata() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: "/contact", title: dict.contact.title, description: dict.form.intro });
}

export default async function Contact() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const [p, kathas, states, spot] = await Promise.all([getProfile(), getKathas(), getStates(), getSpotlight("home")]);
  const featured = spot?.event;
  return (
    <>
      <PageHeader title={dict.contact.title} intro={dict.form.intro}>
        <Breadcrumbs locale={locale} items={[{ name: dict.nav.contact, path: "/contact" }]} />
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[2fr_1fr]">
        <section id="book" aria-labelledby="book-h" className="scroll-mt-24">
          <h2 id="book-h" className="mb-5 font-display text-3xl text-accent">{dict.form.title}</h2>
          <BookingForm
            f={dict.form}
            locale={locale}
            whatsapp={p.whatsapp}
            kathas={kathas.map((k) => ({ value: k.slug, label: t(k.name, locale) }))}
            states={[...states.map((s) => ({ value: s.slug, label: t(s.name, locale) })), { value: "other", label: locale === "hi" ? "अन्य" : "Other" }]}
          />
        </section>
        <aside className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-card">
            <h2 className="bg-accent px-6 py-4 font-display text-2xl text-paper">{dict.contact.office}</h2>
            <address className="space-y-4 p-6 not-italic">
              <a href={`tel:${p.phone}`} className="flex items-center gap-3 text-lg font-semibold hover:text-brand">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper-2 text-brand" aria-hidden>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
                </span>
                {prettyPhone(p.phone)}
              </a>
              <a href={`https://wa.me/${p.whatsapp}`} rel="noopener" className="flex items-center gap-3 font-semibold hover:text-brand">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper-2 text-brand" aria-hidden>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21Z" /></svg>
                </span>
                {dict.cta.whatsapp}
              </a>
              {p.email && <p><a href={`mailto:${p.email}`} className="text-brand underline">{p.email}</a></p>}
              <p className="border-t border-line pt-4 text-ink-soft">{t(p.address, locale)}</p>
            </address>
          </div>
          {featured && (
            <Link href={localePath(locale, `/events/${featured.slug}`)} className="group block overflow-hidden rounded-2xl border border-gold/50 bg-card shadow-sm transition-shadow hover:shadow-lg">
              {featured.poster && <Image src={featured.poster.src} alt={t(featured.poster.alt, locale)} placeholder="blur" sizes="(min-width: 1024px) 360px, 100vw" className="h-auto w-full" />}
              <span className="block p-5">
                <span className="text-sm font-semibold text-brand">{dict.events.featured}</span>
                <span className="mt-1 block font-display text-xl group-hover:text-brand">{t(featured.title, locale)}</span>
                <span className="mt-1 block text-ink-soft">{dateRange(featured.start, featured.end, locale)} • {t(featured.city, locale)}</span>
              </span>
            </Link>
          )}
          {p.upi && (
            <div id="donate" className="rounded-2xl border border-line bg-card p-6">
              <h2 className="font-display text-2xl text-accent">{dict.contact.donate}</h2>
              <div className="mt-4"><UpiDonate upi={p.upi} name={p.upiName} locale={locale} id="upi-contact" compact /></div>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
