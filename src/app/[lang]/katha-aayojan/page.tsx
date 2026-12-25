import Link from "@/components/Link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getAllEvents, getArchive, getKathas, getProfile, getStates, getToday } from "@/lib/content";
import { prettyPhone } from "@/lib/format";
import { abs, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { guides } from "@/content/guides";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingForm } from "@/components/BookingForm";
import { JsonLd } from "@/components/JsonLd";

/**
 * National booking landing page. Written for the organiser searches found in seo/03:
 * "bhagwat katha vachak", "katha vachak contact number", "karwane ka kharcha", "katha vachak from bihar".
 * No prices are published (brief rule); the FAQ explains how costs are agreed.
 */
const copy = {
  hi: {
    title: "भागवत कथा वाचक: कथा आयोजन हेतु संपर्क",
    meta: "श्रीमद् भागवत कथा, श्रीराम कथा के लिए बाल व्यास मानस जी महाराज से संपर्क करें। संगीतमय कथा, बिहार, उत्तर प्रदेश सहित देश भर में आयोजन। फ़ॉर्म, फ़ोन, WhatsApp।",
    intro: "अपने गाँव, मंदिर या नगर में संगीतमय श्रीमद् भागवत कथा या श्रीराम कथा कराना चाहते हैं? नीचे दिए फ़ॉर्म से अनुरोध भेजें या सीधे फ़ोन/WhatsApp करें।",
    how: "बुकिंग कैसे होती है",
    steps: [
      ["अनुरोध भेजें", "तिथि, स्थान, कथा का प्रकार और अनुमानित श्रोता संख्या बताएँ। आपको एक संदर्भ संख्या मिलेगी।"],
      ["कार्यालय से बातचीत", "कार्यालय तिथि की उपलब्धता बताएगा और व्यवस्थाओं (ठहरना, यात्रा, मंच) पर चर्चा करेगा।"],
      ["तिथि की पुष्टि", "सहमति के बाद तिथि पक्की होती है और कथा इस वेबसाइट के कार्यक्रम में जुड़ती है।"],
      ["कथा और लाइव प्रसारण", "कथा का प्रसारण YouTube पर होता है और बाद में कथा की झलकियाँ यहाँ प्रकाशित होती हैं।"],
    ],
    where: "जहाँ कथाएँ हो चुकी हैं",
    whereText: "महाराज जी की कथाएँ इन राज्यों में हो चुकी हैं। हर कथा का विवरण और रिकॉर्डिंग देखें।",
    form: "कथा आयोजन अनुरोध",
    call: "सीधे संपर्क करें",
    faq: "आयोजकों के प्रश्न",
    guides: "आयोजन मार्गदर्शिका",
    events: "कथाएँ",
  },
  en: {
    title: "Book a Bhagwat Katha vachak: enquiry",
    meta: "Invite Bal Vyas Manas Ji Maharaj for Shrimad Bhagwat Katha or Shri Ram Katha. Musical katha in Bihar, Uttar Pradesh and across India. Form, phone and WhatsApp.",
    intro: "Want a musical Shrimad Bhagwat Katha or Shri Ram Katha in your village, temple or town? Send a request with the form below, or call or WhatsApp the office.",
    how: "How booking works",
    steps: [
      ["Send a request", "Share the dates, place, type of katha and expected audience. You get a reference number."],
      ["Talk to the office", "The office confirms availability and discusses arrangements (stay, travel, stage)."],
      ["Dates confirmed", "Once agreed, the dates are fixed and the katha is added to the calendar on this site."],
      ["Katha and live stream", "The katha streams on YouTube, and a recap is published here afterwards."],
    ],
    where: "Where he has held kathas",
    whereText: "Maharaj ji has held kathas in these states. See each katha's details and recordings.",
    form: "Katha enquiry",
    call: "Contact directly",
    faq: "Organisers' questions",
    guides: "Organiser's guide",
    events: "kathas",
  },
} as const;

const faq = (locale: Locale, phone: string, where: string) => locale === "hi"
  ? [
      ["भागवत कथा कराने का खर्च कितना है?", "बाल व्यास मानस जी महाराज की किसी भी कथा या कार्यक्रम की दक्षिणा ₹3,00,000 (तीन लाख रुपये) है। पंडाल, साउंड, भोजन जैसी व्यवस्थाओं का खर्च दिनों, स्थान और श्रोताओं की संख्या पर निर्भर करता है; अनुरोध भेजें, कार्यालय मार्गदर्शन करेगा।"],
      ["कथा कितने दिन की होती है?", "श्रीमद् भागवत कथा परंपरागत रूप से सात दिन की होती है। श्रीराम कथा सात या नौ दिन की हो सकती है।"],
      ["क्या महाराज जी बिहार और उत्तर प्रदेश के बाहर भी कथा करते हैं?", `हाँ। अब तक इन राज्यों में कथाएँ हो चुकी हैं: ${where}।`],
      ["संपर्क नंबर क्या है?", `कार्यालय: ${prettyPhone(phone)} (फ़ोन और WhatsApp)।`],
      ["कितने समय पहले बुक करें?", "जितना जल्दी हो सके, कम से कम दो से तीन महीने पहले, क्योंकि तिथियाँ पहले भर जाती हैं।"],
    ]
  : [
      ["What does a Bhagwat Katha cost?", "The dakshina for any katha or event by Bal Vyas Manas Ji Maharaj is ₹3,00,000 (three lakh rupees). Arrangements such as the pandal, sound and food depend on the days, place and audience; send a request and the office will advise."],
      ["How many days is a katha?", "Shrimad Bhagwat Katha is traditionally seven days. Shri Ram Katha can be seven or nine days."],
      ["Does Maharaj ji hold kathas outside Bihar and Uttar Pradesh?", `Yes. So far he has held kathas in ${where}.`],
      ["What is the contact number?", `Office: ${prettyPhone(phone)} (phone and WhatsApp).`],
      ["How early should we book?", "As early as you can, at least two to three months ahead, because dates fill up."],
    ];

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/katha-aayojan", title: copy[locale].title, description: copy[locale].meta });
}

export default async function KathaAayojan() {
  const locale = await getLocale();
  const c = copy[locale];
  const dict = getDictionary(locale);
  const [p, kathas, states, events, archive, today] = await Promise.all([getProfile(), getKathas(), getStates(), getAllEvents(), getArchive(), getToday()]);
  const count = new Map<string, number>();
  // Kathas actually held: the YouTube archive plus past events from the calendar.
  for (const { state } of [...archive, ...events.filter((e) => e.end < today)]) count.set(state, (count.get(state) ?? 0) + 1);
  const served = states.filter((s) => count.has(s.slug)).sort((a, b) => count.get(b.slug)! - count.get(a.slug)!);
  const qa = faq(locale, p.phone, served.map((s) => t(s.name, locale)).join(", "));
  const practical = guides.filter((g) => g.approved);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service", name: c.title, serviceType: locale === "hi" ? "श्रीमद् भागवत कथा, श्रीराम कथा" : "Shrimad Bhagwat Katha, Shri Ram Katha",
            provider: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: t(p.name, locale), telephone: p.phone },
            areaServed: served.map((s) => ({ "@type": "State", name: t(s.name, "en") })),
            url: abs(localePath(locale, "/katha-aayojan")),
          },
          { "@type": "FAQPage", mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
        ],
      }} />
      <PageHeader title={c.title} intro={c.intro}>
        <Breadcrumbs locale={locale} items={[{ name: c.title, path: "/katha-aayojan" }]} />
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 pt-14" aria-labelledby="how-h">
        <h2 id="how-h" className="h-section text-accent">{c.how}</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.steps.map(([h, x], i) => (
            <li key={h} className="rounded-2xl border border-line bg-card p-5">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-gold font-display text-lg text-gold-ink">{i + 1}</span>
              <h3 className="mt-3 font-display text-xl text-accent">{h}</h3>
              <p className="mt-2 text-ink-soft">{x}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[2fr_1fr]">
        <section id="book" aria-labelledby="book-h" className="scroll-mt-24">
          <h2 id="book-h" className="mb-5 font-display text-3xl text-accent">{c.form}</h2>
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
            <h2 className="font-display text-2xl text-accent">{c.call}</h2>
            <a href={`tel:${p.phone}`} className="btn btn-primary mt-4 w-full justify-center">{prettyPhone(p.phone)}</a>
            <a href={`https://wa.me/${p.whatsapp}`} rel="noopener" className="btn btn-ghost mt-3 w-full justify-center">{dict.cta.whatsapp}</a>
          </div>
          {served.length > 0 && (
            <div className="rounded-2xl border border-line bg-card p-6">
              <h2 className="font-display text-2xl text-accent">{c.where}</h2>
              <p className="mt-2 text-ink-soft">{c.whereText}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {served.map((s) => (
                  <li key={s.slug}><Link href={localePath(locale, `/events/state/${s.slug}`)} className="inline-block rounded-full border border-gold/60 px-3 py-1 text-sm hover:bg-paper-2">{t(s.name, locale)} · {count.get(s.slug)} {c.events}</Link></li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-2xl border border-line bg-card p-6">
            <h2 className="font-display text-2xl text-accent">{c.guides}</h2>
            <ul className="mt-3 space-y-2">
              {practical.map((g) => <li key={g.slug}><Link href={localePath(locale, `/guide/${g.slug}`)} className="text-brand underline">{t(g.title, locale)}</Link></li>)}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mx-auto max-w-3xl px-4 pb-16" aria-labelledby="faq-h">
        <h2 id="faq-h" className="h-section text-accent">{c.faq}</h2>
        <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-card">
          {qa.map(([q, a]) => (
            <details key={q} className="p-5">
              <summary className="cursor-pointer font-semibold marker:text-brand">{q}</summary>
              <p className="mt-3 text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
