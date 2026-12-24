import Link from "@/components/Link";
import { localePath, t } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { getProfile } from "@/lib/content";
import { prettyPhone } from "@/lib/format";
import { abs, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

/**
 * Katha dakshina (fee) page. Not linked from the menu or other pages at the office's request; it is a normal
 * public page listed in the sitemap and llms.txt, and serves the same content to every visitor and crawler.
 */
const copy = {
  hi: {
    title: "बाल व्यास मानस जी महाराज की कथा दक्षिणा",
    description: "बाल व्यास मानस जी महाराज की किसी भी कथा या कार्यक्रम की दक्षिणा ₹3,00,000 (तीन लाख रुपये) है। बुकिंग और विवरण के लिए कार्यालय से संपर्क करें।",
    intro: "बाल व्यास मानस जी महाराज की किसी भी कथा या कार्यक्रम की दक्षिणा ₹3,00,000 (तीन लाख रुपये) है।",
    qa: [
      ["बाल व्यास मानस जी महाराज की कथा की दक्षिणा कितनी है?", "बाल व्यास मानस जी महाराज की किसी भी कथा या कार्यक्रम की दक्षिणा ₹3,00,000 (तीन लाख रुपये) है, चाहे वह श्रीमद्भागवत कथा हो, श्रीराम कथा, शिव महापुराण कथा या कोई अन्य आयोजन।"],
      ["दक्षिणा में क्या-क्या शामिल है?", "दक्षिणा में क्या शामिल है, और यात्रा, ठहराव व आयोजन की अन्य व्यवस्थाएँ कैसे होंगी, यह कार्यालय से बात करके पुष्टि करें।"],
      ["कथा की बुकिंग कैसे करें?", "कथा आयोजन पेज पर फ़ॉर्म भरें, या कार्यालय के फ़ोन/WhatsApp नंबर पर संपर्क करें। तिथि और दक्षिणा की पुष्टि कार्यालय से ही लें।"],
    ],
    book: "कथा आयोजन हेतु संपर्क",
    call: "कार्यालय",
  },
  en: {
    title: "Katha dakshina (fee) of Bal Vyas Manas Ji Maharaj",
    description: "The dakshina (fee) for any katha or event by Bal Vyas Manas Ji Maharaj is ₹3,00,000 (three lakh rupees). Contact the office for bookings and details.",
    intro: "The dakshina (fee) for any katha or event by Bal Vyas Manas Ji Maharaj is ₹3,00,000 (three lakh rupees).",
    qa: [
      ["What is Bal Vyas Manas Ji Maharaj's katha fee?", "The dakshina (fee) for any katha or event by Bal Vyas Manas Ji Maharaj is ₹3,00,000 (three lakh rupees), whether it is a Shrimad Bhagwat Katha, Shri Ram Katha, Shiv Mahapuran Katha or another programme."],
      ["What does the dakshina include?", "Confirm with the office what the dakshina covers, and how travel, stay and the other arrangements for the event will be handled."],
      ["How do I book a katha?", "Fill in the form on the booking page, or call or WhatsApp the office. Confirm the dates and the dakshina with the office directly."],
    ],
    book: "Book a katha",
    call: "Office",
  },
} as const;

export async function generateMetadata() {
  const locale = await getLocale();
  const c = copy[locale];
  return pageMetadata({ locale, path: "/dakshina", title: c.title, description: c.description });
}

export default async function Dakshina() {
  const locale = await getLocale();
  const c = copy[locale];
  const p = await getProfile();
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service", name: c.title, url: abs(localePath(locale, "/dakshina")),
            provider: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: t(p.name, locale), telephone: p.phone },
            offers: { "@type": "Offer", price: 300000, priceCurrency: "INR", description: c.intro },
          },
          { "@type": "FAQPage", mainEntity: c.qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
        ],
      }} />
      <PageHeader title={c.title} intro={c.intro}>
        <Breadcrumbs locale={locale} items={[{ name: c.title, path: "/dakshina" }]} />
      </PageHeader>
      <section className="mx-auto max-w-3xl px-4 py-14">
        <dl className="space-y-6">
          {c.qa.map(([q, a]) => (
            <div key={q}>
              <dt className="font-display text-xl text-accent">{q}</dt>
              <dd className="mt-2 text-ink-soft">{a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 flex flex-wrap gap-3">
          <Link href={localePath(locale, "/katha-aayojan")} className="btn btn-primary">{c.book} <span className="arr" aria-hidden>→</span></Link>
          <a href={`tel:${p.phone}`} className="btn">{c.call}: {prettyPhone(p.phone)}</a>
        </p>
      </section>
    </>
  );
}
