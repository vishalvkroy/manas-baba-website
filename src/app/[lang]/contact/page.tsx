import { t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getKathas, getProfile, getStates } from "@/lib/content";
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
  const [p, kathas, states] = await Promise.all([getProfile(), getKathas(), getStates()]);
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
          <div className="rounded-2xl border border-line bg-card p-6">
            <h2 className="font-display text-2xl text-accent">{dict.contact.office}</h2>
            <address className="mt-3 space-y-2 not-italic">
              <p>{t(p.address, locale)}</p>
              <p><a href={`tel:${p.phone}`} className="text-brand underline">{p.phone}</a></p>
              <p><a href={`https://wa.me/${p.whatsapp}`} rel="noopener" className="text-brand underline">{dict.cta.whatsapp}</a></p>
              <p><a href={`mailto:${p.email}`} className="text-brand underline">{p.email}</a></p>
            </address>
          </div>
          <div id="donate" className="rounded-2xl border border-line bg-card p-6">
            <h2 className="font-display text-2xl text-accent">{dict.contact.donate}</h2>
            <p className="mt-3">UPI: <strong className="select-all">{p.upi}</strong></p>
          </div>
        </aside>
      </div>
    </>
  );
}
