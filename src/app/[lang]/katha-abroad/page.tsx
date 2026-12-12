import Link from "@/components/Link";
import { permanentRedirect } from "next/navigation";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getKathas, getProfile, getStates } from "@/lib/content";
import { abs, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { posts, timeZones, visaLinks } from "@/content/blog";
import { PageHeader, Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingForm } from "@/components/BookingForm";
import { JsonLd } from "@/components/JsonLd";

/**
 * Hub for organisers outside India (global SEO plan, Dec 2026). English only. Country pages come
 * later, one per country only once the office sends that visit's details (no doorway pages).
 * Visited countries are from Maharaj ji's own parichay; nothing here adds visits or terms he has not given.
 */
const title = "Host a Bhagwat Katha or Ram Katha outside India";
const description = "Invite Bal Vyas Manas Ji Maharaj for Shrimad Bhagwat Katha, Ram Katha or Gita pravachan in the UK, Europe, USA, Canada, Australia, Mauritius and beyond. How booking works, visas, live times and enquiry form.";
const visited = ["United Kingdom (London)", "Netherlands", "Mauritius", "Suriname", "Indonesia", "Vietnam"];
const steps: [string, string][] = [
  ["Send an enquiry", "Choose your country in the form below and give the katha, two date options, the city, the venue and the expected audience. You get a reference number straight away."],
  ["Talk to the office", "The office replies on WhatsApp or email about availability, the size of the team, travel and stay."],
  ["Invitation letter and visa", "Your mandir or association sends a formal invitation letter. The team applies for visas following your country's official rules."],
  ["Confirm and announce", "Once visas and flights are in place, the dates are confirmed and the katha is added to this website's calendar."],
  ["Katha and live stream", "The katha is streamed on YouTube so relatives in India and around the world can join."],
];
const faq: [string, string][] = [
  ["Does Maharaj ji give katha outside India?", "Yes. He has given katha and pravachan in the Netherlands, Indonesia, Mauritius, Suriname, Vietnam and London. Send an enquiry with your dates and the office will reply."],
  ["Which kathas can be hosted abroad?", "Shrimad Bhagwat Katha (usually a seven-day Bhagwat Saptah), Shri Ram Katha, Shiv Mahapuran Katha, Gita pravachan and Bharat Gatha. A shorter programme can be discussed with the office."],
  ["What does it cost?", "It depends on the city, the length and the size of the gathering. Our cost checklist lists every item to budget for; travel and dakshina are discussed with the office."],
  ["Can the katha be held in English?", "The katha is given in Hindi. Organisers often share a short English summary of each day so that young people and guests can follow."],
  ["How do we contact the office from abroad?", "Use the enquiry form on this page with your international number, or WhatsApp the office number at the top of the site."],
];

export async function generateMetadata() {
  return pageMetadata({ locale: "en", only: "en", path: "/katha-abroad", title, description });
}

export default async function KathaAbroad() {
  const locale = await getLocale();
  if (locale !== "en") permanentRedirect("/en/katha-abroad");
  const [p, kathas, states] = await Promise.all([getProfile(), getKathas(), getStates()]);
  const dict = getDictionary("en");
  const url = abs(localePath("en", "/katha-abroad"));
  const articles = posts.filter((x) => x.approved);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebPage", url, name: title, description, inLanguage: "en", about: { "@id": `${SITE_URL}/#person` } },
          { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
        ],
      }} />
      <PageHeader eyebrow="For mandirs and Hindu associations abroad" title={title} intro="Invite Bal Vyas Manas Ji Maharaj for Shrimad Bhagwat Katha, Shri Ram Katha, Shiv Mahapuran Katha or Gita pravachan in your city. Here is how hosting from abroad works.">
        <Breadcrumbs locale="en" items={[{ name: "Katha abroad", path: "/katha-abroad" }]} />
      </PageHeader>

      <Section id="visited" title="Where Maharaj ji has given katha abroad">
        <div className="mx-auto max-w-4xl">
          <ul className="flex flex-wrap justify-center gap-3">
            {visited.map((c) => <li key={c} className="rounded-full border border-gold/60 bg-card px-4 py-2 font-display text-lg text-accent">{c}</li>)}
          </ul>
          <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-ink-soft">
            Trained in the gurukul tradition and giving katha since 2009, Maharaj ji has carried Shrimad Bhagwat Katha, Ram Katha and Gita pravachan to Indian communities in these countries. <Link href="/en/about" className="underline hover:text-brand">Read his story</Link>.
          </p>
        </div>
      </Section>

      <Section id="kathas" title="Kathas you can host" tone="warm">
        <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {kathas.map((k) => (
            <li key={k.slug}>
              <Link href={localePath("en", `/katha/${k.slug}`)} className="block h-full rounded-2xl border border-line bg-card p-5 hover:border-brand">
                <span className="font-display text-2xl text-accent">{t(k.name, "en")}</span>
                <span className="mt-2 block text-ink-soft">{t(k.summary, "en")}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/en/blog/bharat-gatha" className="block h-full rounded-2xl border border-line bg-card p-5 hover:border-brand">
              <span className="font-display text-2xl text-accent">Bharat Gatha</span>
              <span className="mt-2 block text-ink-soft">The stories of India&apos;s freedom fighters, told the way a katha is told.</span>
            </Link>
          </li>
        </ul>
      </Section>

      <Section id="how" title="How booking from abroad works">
        <ol className="mx-auto grid max-w-3xl gap-5">
          {steps.map(([h, d], i) => (
            <li key={h} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold font-display text-lg text-gold-ink">{i + 1}</span>
              <span><span className="block font-display text-xl text-accent">{h}</span><span className="mt-1 block text-lg text-ink-soft">{d}</span></span>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-8 max-w-3xl text-center text-lg">
          The full checklist is in <Link href="/en/blog/host-bhagwat-katha-abroad" className="underline hover:text-brand">How to host a Bhagwat Katha abroad</Link>.
        </p>
      </Section>

      <Section id="visas" title="Visas: official guidance by country" tone="warm">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg">Visa rules change, so we link to each government&apos;s own page rather than summarise them. Read it before you fix dates, and follow it exactly.</p>
          <ul className="mt-5 divide-y divide-line rounded-2xl border border-line bg-card">
            {visaLinks.map((v) => (
              <li key={v.url} className="flex flex-wrap items-baseline justify-between gap-2 p-4">
                <span className="font-semibold">{v.country}</span>
                <a href={v.url} rel="noopener" target="_blank" className="text-brand underline">{v.label} ↗</a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="live" title="Watch live in your time zone">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-lg">Every katha streams live on the official YouTube channel <a href="https://www.youtube.com/@balvyasmanasji" rel="noopener" target="_blank" className="underline hover:text-brand">@balvyasmanasji</a>. Katha times are given in Indian Standard Time (UTC+5:30, no summer time).</p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-card">
            <table className="w-full text-left">
              <thead className="bg-paper-2 text-accent"><tr><th scope="col" className="px-4 py-3">Where you are</th><th scope="col" className="px-4 py-3">Standard time</th><th scope="col" className="px-4 py-3">Summer time</th></tr></thead>
              <tbody className="divide-y divide-line">
                {timeZones.map(([c, a, b]) => <tr key={c}><th scope="row" className="px-4 py-3 font-semibold">{c}</th><td className="px-4 py-3">{a}</td><td className="px-4 py-3">{b}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center"><Link href="/en/blog/watch-bhagwat-katha-live-abroad" className="link-arrow">Examples and tips for following a saptah from abroad <span className="arr" aria-hidden>→</span></Link></p>
        </div>
      </Section>

      <section id="enquiry" aria-labelledby="enquiry-h" className="grain border-y border-gold/40 bg-paper-2">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h2 id="enquiry-h" className="h-section text-center text-accent">Send an enquiry</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-lg text-ink-soft">Choose your country, give your WhatsApp number with its country code, and the office will reply.</p>
          <div className="mt-8">
            <BookingForm
              f={dict.form}
              locale="en"
              whatsapp={p.whatsapp}
              defaultCountry=""
              kathas={kathas.map((k) => ({ value: k.slug, label: t(k.name, "en") }))}
              states={[...states.map((s) => ({ value: s.slug, label: t(s.name, "en") })), { value: "other", label: "Other" }]}
            />
          </div>
        </div>
      </section>

      <Section id="faq" title="Questions from organisers abroad">
        <div className="mx-auto max-w-3xl divide-y divide-line rounded-2xl border border-line bg-card">
          {faq.map(([q, a]) => (
            <details key={q} className="p-5">
              <summary className="cursor-pointer font-semibold marker:text-brand">{q}</summary>
              <p className="mt-3 text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="articles" title="Articles for organisers and families abroad" tone="warm">
        <ul className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}><Link href={`/en/blog/${a.slug}`} className="block h-full border border-gold/40 bg-card p-5 font-display text-xl text-accent hover:text-brand">{a.title}</Link></li>
          ))}
        </ul>
        <p className="mt-6 text-center"><Link href="/en/blog" className="link-arrow">All articles <span className="arr" aria-hidden>→</span></Link></p>
      </Section>
    </>
  );
}
