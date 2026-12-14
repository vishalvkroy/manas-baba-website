import Image, { type StaticImageData } from "next/image";
import Link from "@/components/Link";
import { localePath, t, type L10n, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getAllEvents, getProfile, getSeva } from "@/lib/content";
import { Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SevaCard } from "@/components/Cards";
import { Divider, Eyebrow } from "@/components/Ornament";
import { UpiDonate } from "@/components/UpiDonate";
import { dateRange } from "@/lib/format";
import blessing from "@/assets/photos/blessing-open-hands.jpg";
import tulsiMala from "@/assets/photos/tulsi-mala-garland.jpg";
import kathaPagdi from "@/assets/photos/katha-pagdi-speaking.jpg";
import kathaGreen from "@/assets/photos/katha-stage-green.jpg";
import pagdiFlowers from "@/assets/photos/pagdi-flowers.jpg";
import ladduGopal from "@/assets/photos/laddu-gopal.jpg";
import armsRaised from "@/assets/photos/arms-raised.jpg";
import templeDarshan from "@/assets/photos/temple-darshan.jpg";

type Shot = { src: StaticImageData; alt: L10n };
const shot = (src: StaticImageData, hi: string, en: string): Shot => ({ src, alt: { hi, en } });

/*
 * Copy here only restates what the office has given (seva list, parichay, event posters). The
 * "how to help" steps are ways to take part, not claims. Real seva photos replace these when the
 * office sends them.
 */
const PAGES = {
  gau: {
    eyebrow: { hi: "गौ सेवा • गौ सम्मान", en: "Gau seva • Gau samman" },
    hero: shot(tulsiMala, "तुलसी व पुष्प मालाओं से सम्मानित महाराज जी", "Maharaj ji honoured with tulsi and flower garlands"),
    resolve: { hi: "गौ माता को राष्ट्रमाता का सम्मान दिलाने का अभियान", en: "Campaigning for Gau Mata to be honoured as Rashtramata" },
    resolveText: {
      hi: "महाराज जी हर कथा मंच से गौ संरक्षण का संदेश देते हैं और समाज को गौ सेवा से जोड़ते हैं। गौ सम्मान कथाओं के माध्यम से यह संकल्प नगर-नगर तक पहुँच रहा है।",
      en: "From every katha stage Maharaj ji carries the message of protecting Gau Mata and brings people into gau seva. Through Gau Samman kathas the resolve is reaching town after town.",
    },
    eventMatch: /gau/,
    strip: [
      shot(kathaPagdi, "व्यासपीठ से कथा कहते महाराज जी", "Maharaj ji narrating katha from the vyaspeeth"),
      shot(armsRaised, "भाव विभोर महाराज जी", "Maharaj ji, arms raised in devotion"),
      shot(kathaGreen, "कथा के दौरान महाराज जी", "Maharaj ji during katha"),
    ],
  },
  seva: {
    eyebrow: { hi: "मानव सेवा • शिक्षा • धर्म प्रचार", en: "Service • Education • Dharma" },
    hero: shot(blessing, "आशीर्वाद देते महाराज जी", "Maharaj ji giving blessings"),
    resolve: { hi: "सेवा ही सच्ची साधना", en: "Service is true sadhana" },
    resolveText: {
      hi: "वृंदावन में 2016 से 2020 तक महाराज जी ने अनाथाश्रम का संचालन किया, जिसमें नवजात शिशुओं की देखभाल भी शामिल थी। इस सेवा के लिए राष्ट्रपति जी ने उन्हें आमंत्रित कर व्यक्तिगत रूप से सम्मानित किया। यही सेवा भाव आज भंडारे, संस्कार शिविरों और धर्म प्रचार में आगे बढ़ रहा है।",
      en: "From 2016 to 2020 Maharaj ji ran an orphanage in Vrindavan, including care for newborns. For this service the President of India invited and personally honoured him. The same spirit of service carries on today through bhandaras, sanskar camps and sharing dharma.",
    },
    eventMatch: null,
    strip: [
      shot(pagdiFlowers, "कथा समापन पर सम्मान", "Honoured at the close of a katha"),
      shot(ladduGopal, "लड्डू गोपाल को गोद में लिए महाराज जी", "Maharaj ji holding Laddu Gopal"),
      shot(templeDarshan, "मंदिर में दर्शन करते महाराज जी", "Maharaj ji in darshan at a temple"),
    ],
  },
} as const;

const HELP = [
  { icon: "🙏", title: { hi: "दान से सहयोग", en: "Give" }, text: { hi: "नीचे दिए UPI QR से किसी भी राशि का सहयोग करें। रसीद के लिए कार्यालय से संपर्क करें।", en: "Give any amount with the UPI QR below. Contact the office for a receipt." }, href: "#support" },
  { icon: "🤝", title: { hi: "सेवा में सहभागी बनें", en: "Volunteer" }, text: { hi: "अपने नगर में सेवा कार्य से जुड़ने के लिए WhatsApp पर संदेश भेजें।", en: "Message the office on WhatsApp to join seva work in your town." }, href: "whatsapp" },
  { icon: "🕉️", title: { hi: "अपने नगर में कथा कराएँ", en: "Host a katha" }, text: { hi: "कथा आयोजन से सेवा और संस्कार का संदेश आपके क्षेत्र तक पहुँचता है।", en: "Hosting a katha brings the message of seva and sanskar to your area." }, href: "/katha-aayojan" },
] as const;

/** Shared template for /gau-abhiyan and /seva. */
export async function SevaPage({ locale, group, path, title, intro }: {
  locale: Locale; group: "gau" | "seva"; path: string; title: string; intro: string;
}) {
  const dict = getDictionary(locale);
  const page = PAGES[group];
  const [items, p, events] = await Promise.all([getSeva(group), getProfile(), page.eventMatch ? getAllEvents() : []]);
  const related = page.eventMatch ? events.filter((e) => page.eventMatch!.test(e.slug)).slice(-3).reverse() : [];
  const wa = `https://wa.me/${p.whatsapp}?text=${encodeURIComponent(t({ hi: `जय श्री राधे 🙏 मैं ${title} से जुड़ना चाहता/चाहती हूँ।`, en: `Jai Shri Radhe 🙏 I would like to join ${title}.` }, locale))}`;
  return (
    <>
      {/* Hero: words and actions beside a large photo */}
      <div className="grain relative isolate overflow-hidden border-b border-gold/40 bg-paper-2">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-8 sm:pb-20 sm:pt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <div className="text-ink-soft [&_a:hover]:text-brand"><Breadcrumbs locale={locale} items={[{ name: title, path }]} /></div>
            <Eyebrow className="enter mb-4 mt-8 justify-start">{t(page.eyebrow, locale)}</Eyebrow>
            <h1 className="h-display enter text-accent" style={{ "--i": 1 } as React.CSSProperties}>{title}</h1>
            <p className="enter prose-measure mt-5 text-lg text-ink-soft sm:text-xl" style={{ "--i": 2 } as React.CSSProperties}>{intro}</p>
            <div className="enter mt-8 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
              <a href="#support" className="btn btn-primary">{dict.contact.donate}</a>
              <a href={wa} rel="noopener" className="btn btn-ghost">{t({ hi: "सेवा से जुड़ें", en: "Join the seva" }, locale)}</a>
            </div>
          </div>
          <figure className="enter mx-auto w-full max-w-sm" style={{ "--i": 2 } as React.CSSProperties}>
            <div className="arch-card relative overflow-hidden border-2 border-gold/60 p-2">
              <Image src={page.hero.src} alt={t(page.hero.alt, locale)} placeholder="blur" priority
                sizes="(min-width: 1024px) 384px, 90vw" className="arch-card aspect-[3/4] w-full object-cover object-top" />
            </div>
          </figure>
        </div>
        <Divider className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-paper-2 px-2" />
      </div>

      {/* Maharaj ji's resolve */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:py-20">
        <p className="reveal font-display text-3xl leading-snug text-accent sm:text-4xl">{t(page.resolve, locale)}</p>
        <p className="reveal prose-measure mx-auto mt-6 text-lg leading-relaxed text-ink-soft">{t(page.resolveText, locale)}</p>
      </section>

      <Section id="projects" title={t({ hi: "हमारे प्रकल्प", en: "Our projects" }, locale)} tone="warm">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => <SevaCard key={s.slug} s={s} locale={locale} index={i} />)}
        </div>
      </Section>

      {related.length > 0 && (
        <Section id="kathas" align="left" title={t({ hi: "कथा मंच से गौ सम्मान", en: "Gau samman from the katha stage" }, locale)}>
          <ul className="grid gap-6 md:grid-cols-2">
            {related.map((e) => (
              <li key={e.slug} className="reveal">
                <Link href={localePath(locale, `/events/${e.slug}`)} className="group grid h-full gap-5 overflow-hidden rounded-2xl border border-gold/40 bg-card p-4 shadow-sm transition hover:border-brand sm:grid-cols-[160px_1fr]">
                  {e.poster && <Image src={e.poster.src} alt={t(e.poster.alt, locale)} sizes="160px" className="aspect-[3/4] w-full rounded-xl object-cover sm:w-40" />}
                  <div className="self-center">
                    <p className="font-display text-xl text-accent group-hover:text-brand">{t(e.title, locale)}</p>
                    <p className="mt-2 text-ink-soft">📅 {dateRange(e.start, e.end, locale)}</p>
                    <p className="text-ink-soft">📍 {t(e.city, locale)}</p>
                    <span className="mt-3 inline-block font-semibold text-brand">{t({ hi: "कार्यक्रम देखें →", en: "View event →" }, locale)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="help" title={t({ hi: "आप कैसे जुड़ सकते हैं", en: "How you can help" }, locale)}>
        <ul className="grid gap-5 md:grid-cols-3">
          {HELP.map((h) => {
            const href = h.href === "whatsapp" ? wa : h.href.startsWith("#") ? h.href : localePath(locale, h.href);
            return (
              <li key={h.href} className="reveal">
                <a href={href} rel={h.href === "whatsapp" ? "noopener" : undefined} className="block h-full rounded-2xl border border-line bg-card p-6 text-center shadow-sm transition hover:border-brand">
                  <span aria-hidden className="text-4xl">{h.icon}</span>
                  <p className="mt-3 font-display text-2xl text-accent">{t(h.title, locale)}</p>
                  <p className="mt-2 text-ink-soft">{t(h.text, locale)}</p>
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-2 px-4 pb-16 sm:gap-4">
        {page.strip.map((s) => (
          <figure key={s.src.src} className="reveal">
            <Image src={s.src} alt={t(s.alt, locale)} placeholder="blur" sizes="(min-width: 1152px) 370px, 32vw" className="aspect-[4/5] w-full rounded-2xl object-cover" />
          </figure>
        ))}
      </div>

      <section id="support" className="section-dark scroll-mt-16 text-paper">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h2 className="h-section text-gold">{dict.contact.donate}</h2>
          <p className="mx-auto mt-4 max-w-xl opacity-85">{t({ hi: "आपका हर सहयोग सीधे सेवा कार्यों में लगता है।", en: "Every contribution goes to the seva work." }, locale)}</p>
          {p.upi && <div className="mt-8"><UpiDonate upi={p.upi} name={p.upiName} locale={locale} id={`upi-${group}`} /></div>}
          <p className="mt-6 opacity-80">{t({ hi: "रसीद एवं 80G विवरण हेतु कार्यालय से संपर्क करें।", en: "Contact the office for receipts and 80G details." }, locale)}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={wa} rel="noopener" className="btn bg-paper text-accent">WhatsApp</a>
            <Link href={localePath(locale, "/contact")} className="btn border border-paper/50 text-paper">{dict.nav.contact}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
