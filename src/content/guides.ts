import type { L10n } from "@/i18n/config";
import { moreGuides } from "./guides-more";

/**
 * Organiser guides: practical articles written from the keyword research (seo/03-*).
 * `approved` is the review gate from the SEO brief: a guide with religious or scriptural claims stays
 * out of search (noindex, left out of the sitemap) until Maharaj ji's office has read it. Flip it to
 * true only after that review. Practical guides (booking, costs, arrangements) make no scriptural claims.
 */
/** links: internal pages that back up the block (real katha pages, other guides). */
export type GuideBlock = { h: L10n; p?: L10n[]; list?: L10n[]; links?: { label: L10n; path: string }[] };
export type Guide = {
  slug: string;
  title: L10n;
  /** Meta description, about 150 characters, written in the searcher's own words. */
  description: L10n;
  summary: L10n;
  updated: string;
  kind: "practical" | "religious";
  approved: boolean;
  blocks: GuideBlock[];
  faq: { q: L10n; a: L10n }[];
  related: string[];
};

export const guideCopy = {
  hi: {
    title: "कथा आयोजन मार्गदर्शिका",
    intro: "भागवत कथा या राम कथा कराने की तैयारी: कितने दिन, कितना खर्च, क्या व्यवस्था और बुकिंग कैसे होती है। आयोजकों के सबसे ज़्यादा पूछे गए प्रश्नों के सरल उत्तर।",
    read: "पढ़ें",
    updated: "अद्यतन",
    faq: "अक्सर पूछे जाने वाले प्रश्न",
    more: "और मार्गदर्शिकाएँ",
    cta: "अपने गाँव या शहर में कथा कराना चाहते हैं?",
    ctaText: "तिथि, स्थान और आयोजन का विवरण भेजें। कार्यालय आपसे संपर्क करेगा।",
    book: "कथा आयोजन हेतु संपर्क",
    review: "यह लेख समीक्षा में है। पूज्य महाराज जी के कार्यालय की पुष्टि के बाद प्रकाशित होगा।",
  },
  en: {
    title: "Katha organiser's guide",
    intro: "Planning a Bhagwat Katha or Ram Katha: how many days, what it costs, which arrangements are needed and how booking works. Plain answers to the questions organisers ask most.",
    read: "Read",
    updated: "Updated",
    faq: "Frequently asked questions",
    more: "More guides",
    cta: "Want to host a katha in your town or village?",
    ctaText: "Send the dates, place and a few details. The office will get back to you.",
    book: "Enquire about a katha",
    review: "This article is under review and will be published once Maharaj ji's office has confirmed it.",
  },
} as const;

export const guides: Guide[] = [
  {
    slug: "bhagwat-katha-aayojan-kaise-karen",
    kind: "practical",
    approved: true,
    updated: "2026-12-06",
    title: { hi: "भागवत कथा का आयोजन कैसे करें: पूरी तैयारी, चरण दर चरण", en: "How to organise a Bhagwat Katha: a step-by-step plan" },
    description: {
      hi: "भागवत कथा का आयोजन कैसे करें? समिति, तिथि, कथा वाचक से संपर्क, पंडाल, साउंड, कलश यात्रा और भंडारे की तैयारी, आसान चरणों में।",
      en: "How to organise a Bhagwat Katha: committee, dates, booking the katha vachak, pandal, sound, kalash yatra and bhandara, in simple steps.",
    },
    summary: {
      hi: "गाँव, मंदिर या मोहल्ले में भागवत कथा कराने वाले आयोजकों के लिए एक व्यावहारिक योजना, पहली बैठक से पूर्णाहुति तक।",
      en: "A practical plan for anyone hosting a Bhagwat Katha in a village, temple or neighbourhood, from the first meeting to the closing day.",
    },
    blocks: [
      {
        h: { hi: "1. आयोजन समिति बनाएँ", en: "1. Form an organising committee" },
        p: [
          { hi: "एक अकेला व्यक्ति सात दिन का बड़ा आयोजन नहीं सँभाल सकता। शुरुआत में ही पाँच से दस लोगों की समिति बनाएँ और हर काम का एक ज़िम्मेदार तय करें।", en: "One person cannot run a seven-day event alone. Start with a committee of five to ten people and give every task a named owner." },
        ],
        list: [
          { hi: "मुख्य यजमान और संयोजक", en: "Chief yajman and convenor" },
          { hi: "कोषाध्यक्ष (हिसाब और रसीदें)", en: "Treasurer (accounts and receipts)" },
          { hi: "पंडाल, साउंड और बिजली", en: "Pandal, sound and power" },
          { hi: "कलश यात्रा और महिलाओं की व्यवस्था", en: "Kalash yatra and arrangements for women" },
          { hi: "भोजन, प्रसाद और भंडारा", en: "Food, prasad and bhandara" },
          { hi: "प्रचार: पोस्टर, निमंत्रण, सोशल मीडिया और स्थानीय समाचार पत्र", en: "Publicity: posters, invitations, social media and local newspapers" },
        ],
      },
      {
        h: { hi: "2. तिथि और स्थान तय करें", en: "2. Choose the dates and the place" },
        p: [
          { hi: "कथा की तिथि पंचांग देखकर, स्थानीय त्योहारों, फसल के मौसम और परीक्षाओं को ध्यान में रखकर चुनें, ताकि अधिक से अधिक श्रद्धालु आ सकें। एक मुख्य तिथि और एक वैकल्पिक तिथि रखें, क्योंकि लोकप्रिय कथा वाचकों की तिथियाँ महीनों पहले भर जाती हैं।", en: "Pick dates with the panchang in hand and with local festivals, harvest season and exams in mind, so that most people can attend. Keep a first choice and a back-up, because well-known kathavachaks are booked months ahead." },
          { hi: "स्थान ऐसा हो जहाँ श्रोताओं के बैठने, वाहन खड़े करने, पेयजल और शौचालय की व्यवस्था हो सके। मंदिर परिसर, विद्यालय का मैदान या खुला खेत, तीनों में अनुमति पहले ले लें।", en: "The ground needs space for the audience, parking, drinking water and toilets. Whether it is a temple compound, a school ground or an open field, get permission first." },
        ],
      },
      {
        h: { hi: "3. कथा वाचक से समय पर संपर्क करें", en: "3. Contact the kathavachak early" },
        p: [
          { hi: "कथा वाचक के कार्यालय को तिथियाँ, स्थान, कथा का प्रकार (श्रीमद् भागवत, श्रीराम कथा या शिव महापुराण), दिनों की संख्या और अनुमानित श्रोता संख्या बताएँ। ठहरने और आने-जाने की व्यवस्था किसकी ओर से होगी, यह भी शुरुआत में ही स्पष्ट कर लें।", en: "Tell the kathavachak's office the dates, place, type of katha (Shrimad Bhagwat, Shri Ram Katha or Shiv Mahapuran), number of days and expected audience. Settle early who arranges stay and travel." },
          { hi: "बाल व्यास मानस जी महाराज की कथा के लिए आप इसी वेबसाइट के आयोजन फ़ॉर्म या WhatsApp से संपर्क कर सकते हैं। हर अनुरोध को एक संदर्भ संख्या मिलती है।", en: "To invite Bal Vyas Manas Ji Maharaj, use the enquiry form on this website or WhatsApp. Every request gets a reference number." },
        ],
      },
      {
        h: { hi: "4. अनुमति और सुरक्षा", en: "4. Permissions and safety" },
        list: [
          { hi: "स्थानीय प्रशासन या थाने को लिखित सूचना और लाउडस्पीकर की अनुमति", en: "Written notice to the local administration or police station, and loudspeaker permission" },
          { hi: "बिजली विभाग से अस्थायी कनेक्शन या जनरेटर", en: "A temporary power connection or a generator" },
          { hi: "भीड़ के लिए अलग प्रवेश और निकास, अग्निशामक यंत्र, प्राथमिक उपचार", en: "Separate entry and exit for crowds, fire extinguishers and first aid" },
          { hi: "कलश यात्रा के मार्ग के लिए यातायात व्यवस्था", en: "Traffic arrangements for the kalash yatra route" },
        ],
      },
      {
        h: { hi: "5. पंडाल, व्यासपीठ और साउंड", en: "5. Pandal, vyaspeeth and sound" },
        p: [
          { hi: "व्यासपीठ (कथा मंच) ऊँचा और सबको दिखाई देने वाला हो। संगीतमय कथा में वाद्य मंडली के लिए अलग स्थान चाहिए। साउंड ऐसा हो कि पंडाल के अंतिम छोर तक वाणी साफ़ सुनाई दे। यदि कथा का लाइव प्रसारण करना है तो इंटरनेट और कैमरे की व्यवस्था पहले से जाँच लें।", en: "The vyaspeeth (katha stage) should be raised and visible from everywhere. A musical katha needs room for the musicians. The sound must carry clearly to the back of the pandal. If the katha will be streamed live, test the internet and camera set-up in advance." },
        ],
      },
      {
        h: { hi: "6. प्रचार", en: "6. Publicity" },
        list: [
          { hi: "दो से तीन सप्ताह पहले पोस्टर और निमंत्रण पत्र", en: "Posters and invitation cards two to three weeks ahead" },
          { hi: "WhatsApp समूहों में कथा का पेज और लाइव लिंक", en: "The katha's web page and live link shared in WhatsApp groups" },
          { hi: "स्थानीय समाचार पत्र को कथा से पहले और बाद में सूचना और फ़ोटो", en: "A note with photos to the local newspaper before and after the katha" },
        ],
      },
      {
        h: { hi: "7. कलश यात्रा, पूर्णाहुति और भंडारा", en: "7. Kalash yatra, purnahuti and bhandara" },
        p: [
          { hi: "अधिकतर भागवत कथाएँ पहले दिन कलश यात्रा से आरंभ होती हैं और अंतिम दिन हवन, पूर्णाहुति और भंडारे के साथ संपन्न होती हैं। इनकी विधि और सामग्री कथा वाचक की टीम बताती है, इसलिए समिति केवल व्यवस्था पर ध्यान दे: कलश, मार्ग, जल, भोजन सामग्री और स्वयंसेवक।", en: "Most Bhagwat Kathas begin with a kalash yatra on day one and end with havan, purnahuti and a bhandara on the last day. The kathavachak's team gives the method and the items, so the committee can focus on logistics: kalash, route, water, food supplies and volunteers." },
        ],
      },
    ],
    faq: [
      { q: { hi: "भागवत कथा की तैयारी कितने समय पहले शुरू करें?", en: "How far ahead should we start preparing?" }, a: { hi: "कम से कम दो से तीन महीने पहले। कथा वाचक की तिथि पहले तय करें, बाकी तैयारी उसके अनुसार करें।", en: "At least two to three months ahead. Fix the kathavachak's dates first and plan everything else around them." } },
      { q: { hi: "क्या छोटे गाँव में भी कथा हो सकती है?", en: "Can a small village host a katha?" }, a: { hi: "हाँ। कथा का आकार श्रोता संख्या के अनुसार छोटा या बड़ा रखा जा सकता है। आयोजन फ़ॉर्म में अनुमानित श्रोता संख्या लिखें।", en: "Yes. The scale can match the expected audience. Mention the expected number of listeners in the enquiry form." } },
      { q: { hi: "बाल व्यास मानस जी महाराज की कथा कैसे बुक करें?", en: "How do we book Bal Vyas Manas Ji Maharaj?" }, a: { hi: "इस वेबसाइट के कथा आयोजन पेज पर फ़ॉर्म भरें या WhatsApp करें। कार्यालय तिथि की उपलब्धता बताएगा।", en: "Fill in the form on the katha booking page or send a WhatsApp message. The office will confirm whether the dates are free." } },
    ],
    related: ["bhagwat-katha-kharcha", "bhagwat-katha-vyavastha-suchi", "bhagwat-katha-kitne-din-ki-hoti-hai"],
  },
  {
    slug: "bhagwat-katha-kharcha",
    kind: "practical",
    approved: true,
    updated: "2026-12-25",
    title: { hi: "भागवत कथा कराने का खर्च कैसे तय होता है?", en: "What does it cost to host a Bhagwat Katha?" },
    description: {
      hi: "भागवत कथा कराने में कितना खर्चा आता है? पंडाल, साउंड, भोजन, यात्रा और दक्षिणा: खर्च किन बातों पर निर्भर करता है और बजट कैसे बनाएँ।",
      en: "What does a Bhagwat Katha cost? Pandal, sound, food, travel and dakshina: what the cost depends on and how to plan the budget.",
    },
    summary: {
      hi: "कथा का खर्च एक तय रकम नहीं होता। यह आयोजन के आकार, स्थान और व्यवस्थाओं पर निर्भर करता है। यहाँ हर खर्च का हिस्सा समझाया गया है ताकि आप सही बजट बना सकें।",
      en: "There is no single price for a katha. The cost depends on the size, the place and the arrangements. This guide explains each part so you can plan a realistic budget.",
    },
    blocks: [
      {
        h: { hi: "खर्च किन बातों पर निर्भर करता है", en: "What the cost depends on" },
        list: [
          { hi: "दिनों की संख्या: सामान्यतः सात दिन, कभी-कभी नौ दिन या उससे अधिक", en: "Number of days: usually seven, sometimes nine or more" },
          { hi: "अनुमानित श्रोता संख्या, जिससे पंडाल और साउंड का आकार तय होता है", en: "Expected audience, which sets the size of the pandal and sound" },
          { hi: "स्थान: शहर, कस्बा या गाँव, और कथा वाचक के स्थान से दूरी", en: "Place: city, town or village, and the distance from the kathavachak's base" },
          { hi: "संगीतमय कथा में वाद्य मंडली के सदस्यों की संख्या", en: "For a musical katha, the size of the music team" },
          { hi: "भंडारा, प्रसाद और कलश यात्रा का स्तर", en: "The scale of the bhandara, prasad and kalash yatra" },
          { hi: "लाइव प्रसारण, LED स्क्रीन और फ़ोटोग्राफ़ी", en: "Live streaming, LED screens and photography" },
        ],
      },
      {
        h: { hi: "खर्च के मुख्य हिस्से", en: "The main budget heads" },
        list: [
          { hi: "पंडाल, व्यासपीठ, बैठने की व्यवस्था और सजावट", en: "Pandal, vyaspeeth, seating and decoration" },
          { hi: "साउंड, बिजली, जनरेटर और प्रकाश", en: "Sound, power, generator and lighting" },
          { hi: "कथा वाचक और टीम का आना-जाना, ठहरना और भोजन", en: "Travel, stay and meals for the kathavachak and team" },
          { hi: "पूजन सामग्री, कलश यात्रा, हवन और पूर्णाहुति", en: "Puja items, kalash yatra, havan and purnahuti" },
          { hi: "प्रसाद और भंडारा", en: "Prasad and bhandara" },
          { hi: "प्रचार: पोस्टर, निमंत्रण पत्र, बैनर", en: "Publicity: posters, invitations, banners" },
          { hi: "कथा वाचक की दक्षिणा", en: "The kathavachak's dakshina" },
        ],
      },
      {
        h: { hi: "इंटरनेट पर दिखने वाली ‘रेट लिस्ट’ पर भरोसा क्यों न करें", en: "Why not to rely on online 'price lists'" },
        p: [
          { hi: "कई वेबसाइटें कथा का एक तय दाम या प्रति दिन की दर दिखाती हैं। वास्तविकता में हर आयोजन अलग होता है, और दर अक्सर केवल एक हिस्से (जैसे पंडित जी की दक्षिणा) की होती है, पूरे आयोजन की नहीं। सही अनुमान के लिए सीधे कथा वाचक के कार्यालय से अपने आयोजन का विवरण देकर बात करें।", en: "Many websites show a fixed price or a per-day rate. In reality every event is different, and such rates usually cover only one part (such as the pandit's dakshina), not the whole event. For a real estimate, talk to the kathavachak's office with your event's details." },
        ],
      },
      {
        h: { hi: "बजट बनाने के आसान सुझाव", en: "Simple budgeting tips" },
        list: [
          { hi: "हर खर्च के लिए समिति में एक ज़िम्मेदार और अलग हिसाब रखें", en: "Give every budget head an owner on the committee and keep separate accounts" },
          { hi: "दान और सहयोग की रसीद दें, पारदर्शिता से गाँव का विश्वास बढ़ता है", en: "Issue receipts for donations; transparency builds trust" },
          { hi: "स्थानीय दुकानदारों और संस्थाओं से सामग्री के रूप में सहयोग लें", en: "Ask local shops and groups to contribute in kind" },
          { hi: "10 से 15 प्रतिशत राशि अप्रत्याशित खर्चों के लिए रखें", en: "Keep 10 to 15 percent aside for the unexpected" },
        ],
      },
    ],
    faq: [
      { q: { hi: "भागवत कथा कराने में कितना खर्चा आता है?", en: "How much does a Bhagwat Katha cost?" }, a: { hi: "बाल व्यास मानस जी महाराज की दक्षिणा किसी भी कथा या कार्यक्रम के लिए ₹3,00,000 (तीन लाख रुपये) है। इसके अलावा पंडाल, साउंड, भोजन, यात्रा जैसी व्यवस्थाओं का खर्च आयोजन के आकार, दिनों और स्थान पर निर्भर करता है। अपने आयोजन का विवरण भेजें, कार्यालय आपको जानकारी देगा।", en: "Bal Vyas Manas Ji Maharaj's dakshina is ₹3,00,000 (three lakh rupees) for any katha or event. On top of that, arrangements such as the pandal, sound, food and travel depend on the size, days and place. Send your event's details and the office will advise." } },
      { q: { hi: "बाल व्यास मानस जी महाराज की दक्षिणा कितनी है?", en: "What is Bal Vyas Manas Ji Maharaj's dakshina (fee)?" }, a: { hi: "बाल व्यास मानस जी महाराज की किसी भी कथा या कार्यक्रम की दक्षिणा ₹3,00,000 (तीन लाख रुपये) है। पंडाल, साउंड, भोजन जैसी आयोजन की व्यवस्थाएँ इससे अलग हैं; विवरण कार्यालय से पुष्टि करें।", en: "The dakshina for any katha or event by Bal Vyas Manas Ji Maharaj is ₹3,00,000 (three lakh rupees). Event arrangements such as the pandal, sound and food are separate; confirm the details with the office." } },
      { q: { hi: "ठहरने और यात्रा की व्यवस्था कौन करता है?", en: "Who arranges stay and travel?" }, a: { hi: "सामान्यतः आयोजक। आयोजन फ़ॉर्म में बताएँ कि आप कौन-सी व्यवस्था करेंगे।", en: "Usually the organisers. Say in the enquiry form which arrangements you will make." } },
    ],
    related: ["bhagwat-katha-aayojan-kaise-karen", "bhagwat-katha-vyavastha-suchi", "bhagwat-katha-kitne-din-ki-hoti-hai"],
  },
  {
    slug: "bhagwat-katha-vyavastha-suchi",
    kind: "practical",
    approved: true,
    updated: "2026-12-06",
    title: { hi: "भागवत कथा की व्यवस्था सूची: आयोजकों के लिए चेकलिस्ट", en: "Bhagwat Katha arrangements checklist for organisers" },
    description: {
      hi: "भागवत कथा की तैयारी की पूरी चेकलिस्ट: पंडाल, व्यासपीठ, साउंड, पेयजल, कलश यात्रा, भंडारा, अनुमति और स्वयंसेवक। प्रिंट करके समिति में बाँटें।",
      en: "A full checklist for a Bhagwat Katha: pandal, vyaspeeth, sound, drinking water, kalash yatra, bhandara, permissions and volunteers. Print it for your committee.",
    },
    summary: {
      hi: "आयोजन से पहले इस सूची से मिलान करें ताकि कथा के दिनों में कोई कमी न रहे। पूजन की विस्तृत सामग्री सूची कथा वाचक की टीम अलग से देती है।",
      en: "Check this list before the event so nothing is missed during the katha. The detailed puja items list comes separately from the kathavachak's team.",
    },
    blocks: [
      {
        h: { hi: "एक महीना पहले", en: "One month before" },
        list: [
          { hi: "कथा वाचक की तिथि की लिखित पुष्टि", en: "Written confirmation of the kathavachak's dates" },
          { hi: "स्थान, पंडाल और साउंड वाले से बुकिंग", en: "Ground, pandal and sound bookings" },
          { hi: "प्रशासन, लाउडस्पीकर और बिजली की अनुमति के आवेदन", en: "Applications for administration, loudspeaker and power permissions" },
          { hi: "पोस्टर और निमंत्रण पत्र का डिज़ाइन और छपाई", en: "Poster and invitation design and printing" },
          { hi: "कथा वाचक की टीम से पूजन सामग्री की सूची प्राप्त करना", en: "Get the puja items list from the kathavachak's team" },
        ],
      },
      {
        h: { hi: "एक सप्ताह पहले", en: "One week before" },
        list: [
          { hi: "व्यासपीठ, श्रोताओं की बैठक (महिलाएँ, पुरुष, बुज़ुर्ग) का नक्शा", en: "Layout for the vyaspeeth and seating (women, men, elders)" },
          { hi: "पेयजल, शौचालय, पार्किंग, जूता-चप्पल स्टैंड", en: "Drinking water, toilets, parking, footwear stand" },
          { hi: "कलश यात्रा का मार्ग, कलश और महिलाओं की सूची", en: "Kalash yatra route, kalash and list of participating women" },
          { hi: "कथा वाचक और टीम के ठहरने का स्थान और भोजन", en: "Stay and meals for the kathavachak and team" },
          { hi: "लाइव प्रसारण के लिए इंटरनेट की जाँच", en: "Internet test for the live stream" },
        ],
      },
      {
        h: { hi: "कथा के दिनों में", en: "During the katha" },
        list: [
          { hi: "हर दिन साउंड और बिजली की जाँच कथा से एक घंटा पहले", en: "Sound and power check an hour before each session" },
          { hi: "स्वयंसेवक: प्रवेश, बैठक, जल, प्रसाद, स्वच्छता", en: "Volunteers for entry, seating, water, prasad and cleaning" },
          { hi: "प्राथमिक उपचार और आपातकालीन संपर्क नंबर मंच के पास", en: "First aid and emergency numbers near the stage" },
          { hi: "दान पात्र और रसीद की व्यवस्था", en: "Donation box and receipts" },
          { hi: "हर दिन के फ़ोटो और वीडियो, बाद में कथा की झलकियों के लिए", en: "Photos and video each day, for the recap afterwards" },
        ],
      },
      {
        h: { hi: "अंतिम दिन और बाद में", en: "Last day and after" },
        list: [
          { hi: "हवन, पूर्णाहुति और भंडारे की व्यवस्था", en: "Havan, purnahuti and bhandara" },
          { hi: "सहयोगियों का आभार और हिसाब सार्वजनिक करना", en: "Thank contributors and share the accounts" },
          { hi: "स्थानीय समाचार पत्र को समापन की सूचना और फ़ोटो", en: "A closing note and photos to the local paper" },
        ],
      },
    ],
    faq: [
      { q: { hi: "पूजन सामग्री की सूची कहाँ मिलेगी?", en: "Where do we get the puja items list?" }, a: { hi: "कथा वाचक की टीम आपके आयोजन के अनुसार सूची देती है, क्योंकि यह परंपरा और स्थान के अनुसार बदलती है।", en: "The kathavachak's team gives a list for your event, since it varies by tradition and place." } },
      { q: { hi: "कितने स्वयंसेवक चाहिए?", en: "How many volunteers do we need?" }, a: { hi: "श्रोता संख्या पर निर्भर है। प्रवेश, जल, प्रसाद और स्वच्छता के लिए हर काम पर कम से कम दो लोग रखें।", en: "It depends on the audience. Keep at least two people on each of entry, water, prasad and cleaning." } },
    ],
    related: ["bhagwat-katha-aayojan-kaise-karen", "bhagwat-katha-kharcha", "kalash-yatra"],
  },
  {
    slug: "bhagwat-katha-kitne-din-ki-hoti-hai",
    kind: "religious",
    approved: false,
    updated: "2026-12-06",
    title: { hi: "भागवत कथा कितने दिन की होती है? सात दिन की कथा का क्रम", en: "How many days is a Bhagwat Katha? The seven-day order" },
    description: {
      hi: "भागवत कथा कितने दिन की होती है? सप्ताह कथा की परंपरा, सात दिनों में कौन-से प्रसंग होते हैं और कथा का दैनिक समय। आयोजकों के लिए सरल जानकारी।",
      en: "How many days is a Bhagwat Katha? The saptah tradition, which episodes come on which day and the daily timing, explained for organisers.",
    },
    summary: {
      hi: "श्रीमद् भागवत कथा परंपरागत रूप से सात दिन की होती है, जिसे भागवत सप्ताह कहते हैं। यहाँ सामान्य क्रम दिया गया है; वास्तविक क्रम कथा वाचक तय करते हैं।",
      en: "Shrimad Bhagwat Katha is traditionally held over seven days, called the Bhagwat Saptah. This is the usual order; the kathavachak sets the actual plan.",
    },
    blocks: [
      {
        h: { hi: "सात दिन की परंपरा", en: "The seven-day tradition" },
        p: [
          { hi: "भागवत की परंपरा के अनुसार शुकदेव जी ने राजा परीक्षित को सात दिनों में श्रीमद् भागवत सुनाई थी। इसी कारण भागवत कथा प्रायः सात दिन की होती है और इसे भागवत सप्ताह कहा जाता है। कुछ स्थानों पर नौ दिन की कथा भी होती है।", en: "In the Bhagwat tradition, Shukadev narrated the Shrimad Bhagwat to King Parikshit over seven days. That is why a Bhagwat Katha usually lasts seven days and is called a Bhagwat Saptah. Some places hold a nine-day katha." },
        ],
      },
      {
        h: { hi: "दिन के अनुसार सामान्य क्रम", en: "The usual order, day by day" },
        list: [
          { hi: "पहला दिन: कलश यात्रा, भागवत माहात्म्य, परीक्षित प्रसंग", en: "Day 1: kalash yatra, Bhagwat Mahatmya, the story of Parikshit" },
          { hi: "दूसरा दिन: शुकदेव आगमन, सृष्टि वर्णन, कपिल उपदेश", en: "Day 2: Shukadev's arrival, creation, Kapil's teaching" },
          { hi: "तीसरा दिन: ध्रुव चरित्र, प्रह्लाद चरित्र", en: "Day 3: Dhruv and Prahlad" },
          { hi: "चौथा दिन: राम कथा प्रसंग, श्रीकृष्ण जन्मोत्सव (नंद उत्सव)", en: "Day 4: Ram katha episodes, Shri Krishna's birth (Nand utsav)" },
          { hi: "पाँचवाँ दिन: बाल लीलाएँ, गोवर्धन पूजा, छप्पन भोग", en: "Day 5: childhood leelas, Govardhan puja, chhappan bhog" },
          { hi: "छठा दिन: महारास, रुक्मिणी विवाह", en: "Day 6: Maharaas, Rukmini vivah" },
          { hi: "सातवाँ दिन: सुदामा चरित्र, परीक्षित मोक्ष, हवन और पूर्णाहुति", en: "Day 7: Sudama, Parikshit's liberation, havan and purnahuti" },
        ],
      },
      {
        h: { hi: "रोज़ कितने घंटे कथा होती है", en: "How long each day's katha lasts" },
        p: [
          { hi: "सामान्यतः प्रतिदिन तीन से चार घंटे, अधिकतर दोपहर बाद। सटीक समय आयोजन और मौसम के अनुसार कथा वाचक के कार्यालय से तय होता है।", en: "Usually three to four hours a day, mostly in the afternoon. The exact time is set with the kathavachak's office to suit the event and the season." },
        ],
      },
    ],
    faq: [
      { q: { hi: "क्या भागवत कथा तीन या पाँच दिन की हो सकती है?", en: "Can a Bhagwat Katha be three or five days?" }, a: { hi: "छोटी अवधि के प्रवचन होते हैं, पर भागवत सप्ताह परंपरा से सात दिन का होता है। अपनी आवश्यकता कार्यालय को बताएँ।", en: "Shorter discourses happen, but a Bhagwat Saptah is traditionally seven days. Tell the office what you need." } },
      { q: { hi: "राम कथा कितने दिन की होती है?", en: "How many days is a Ram Katha?" }, a: { hi: "राम कथा प्रायः सात या नौ दिन की होती है।", en: "A Ram Katha is usually seven or nine days." } },
    ],
    related: ["bhagwat-katha-aayojan-kaise-karen", "kalash-yatra", "bhagwat-katha-kharcha"],
  },
  {
    slug: "kalash-yatra",
    kind: "religious",
    approved: false,
    updated: "2026-12-06",
    title: { hi: "भागवत कथा में कलश यात्रा: महत्व और तैयारी", en: "Kalash yatra at a Bhagwat Katha: meaning and preparation" },
    description: {
      hi: "भागवत कथा में कलश यात्रा क्यों निकाली जाती है, इसका महत्व क्या है और आयोजक इसकी तैयारी कैसे करें: मार्ग, कलश, समय और व्यवस्था।",
      en: "Why a kalash yatra opens a Bhagwat Katha, what it means and how organisers prepare: route, kalash, timing and arrangements.",
    },
    summary: {
      hi: "कथा का शुभारंभ प्रायः कलश यात्रा से होता है, जिसमें श्रद्धालु महिलाएँ जल से भरे कलश लेकर कथा स्थल तक जाती हैं।",
      en: "A katha usually opens with a kalash yatra, in which women devotees carry water-filled kalash in procession to the katha ground.",
    },
    blocks: [
      {
        h: { hi: "कलश यात्रा का महत्व", en: "What the kalash yatra means" },
        p: [
          { hi: "कलश को मंगल और पूर्णता का प्रतीक माना जाता है। कलश यात्रा से पूरे गाँव या नगर को कथा का निमंत्रण मिलता है और कथा स्थल का वातावरण पवित्र और उत्सवमय बनता है।", en: "The kalash is a symbol of auspiciousness and fullness. The procession invites the whole village or town to the katha and sets a sacred, festive mood at the ground." },
        ],
      },
      {
        h: { hi: "आयोजक क्या तैयारी करें", en: "What organisers should prepare" },
        list: [
          { hi: "जलाशय या मंदिर से कथा स्थल तक का सुरक्षित मार्ग और यातायात व्यवस्था", en: "A safe route from the water source or temple to the ground, with traffic control" },
          { hi: "कलश, नारियल, आम के पत्ते और चुनरी: सटीक सूची कथा वाचक की टीम देती है", en: "Kalash, coconuts, mango leaves and chunri; the exact list comes from the kathavachak's team" },
          { hi: "भाग लेने वाली महिलाओं के नाम पहले से दर्ज करें", en: "Register participating women in advance" },
          { hi: "सुबह का समय रखें, गर्मी में पेयजल की व्यवस्था करें", en: "Hold it in the morning; arrange drinking water in hot weather" },
          { hi: "बैंड, ध्वज और स्वयंसेवक", en: "Band, flags and volunteers" },
        ],
      },
    ],
    faq: [
      { q: { hi: "कलश यात्रा किस दिन निकलती है?", en: "On which day is the kalash yatra held?" }, a: { hi: "सामान्यतः कथा के पहले दिन, कथा आरंभ होने से पहले।", en: "Usually on the first day, before the katha begins." } },
    ],
    related: ["bhagwat-katha-vyavastha-suchi", "bhagwat-katha-kitne-din-ki-hoti-hai", "bhagwat-katha-aayojan-kaise-karen"],
  },
  {
    slug: "katha-vachak-kaise-chunen",
    kind: "practical",
    approved: true,
    updated: "2026-12-07",
    title: { hi: "भागवत कथा वाचक कैसे चुनें: आयोजकों के लिए 7 बातें", en: "How to choose a Bhagwat Katha vachak: 7 things to check" },
    description: {
      hi: "अपने गाँव या मंदिर के लिए भागवत कथा वाचक कैसे चुनें? पिछली कथाएँ, वीडियो, संपर्क का आधिकारिक माध्यम, संगीत मंडली और व्यवस्थाएँ: चुनने से पहले क्या देखें।",
      en: "How to choose a Bhagwat Katha vachak for your village or temple: past kathas, videos, official contact, music team and arrangements to check first.",
    },
    summary: {
      hi: "कथा वाचक का चुनाव पूरे आयोजन की सफलता तय करता है। बुकिंग से पहले इन सात बातों को परख लें।",
      en: "The choice of kathavachak shapes the whole event. Check these seven things before you book.",
    },
    blocks: [
      {
        h: { hi: "1. उनकी पिछली कथाएँ देखें", en: "1. Look at their past kathas" },
        p: [{ hi: "जिन कथा वाचकों की कथाओं के पूरे वीडियो YouTube पर उपलब्ध हैं, उनकी शैली, भाषा और श्रोताओं की प्रतिक्रिया आप पहले ही देख सकते हैं। कम से कम एक पूरा दिन सुनें, केवल छोटे वीडियो नहीं।", en: "If a kathavachak's full kathas are on YouTube, you can judge their style, language and how audiences respond. Listen to at least one full day, not just short clips." }],
      },
      {
        h: { hi: "2. आपके क्षेत्र में अनुभव", en: "2. Experience in your region" },
        p: [{ hi: "जिन्होंने आपके राज्य या ज़िले में पहले कथा की है, वे वहाँ की भाषा, परंपरा और श्रोताओं को समझते हैं। स्थानीय आयोजकों से उनके अनुभव पूछें।", en: "Someone who has held kathas in your state or district knows the language, customs and audience there. Ask local organisers about their experience." }],
      },
      {
        h: { hi: "3. आधिकारिक संपर्क से ही बात करें", en: "3. Use the official contact only" },
        p: [{ hi: "कई प्रसिद्ध नामों के नकली पेज और बिचौलिए होते हैं। बुकिंग केवल कथा वाचक की आधिकारिक वेबसाइट, आधिकारिक YouTube चैनल पर दिए नंबर या कार्यालय से करें, और किसी अनजान खाते में अग्रिम राशि न भेजें।", en: "Well-known names attract fake pages and middlemen. Book only through the kathavachak's official website, the number on the official YouTube channel or the office, and never send an advance to an unknown account." }],
      },
      {
        h: { hi: "4. संगीतमय कथा या प्रवचन", en: "4. Musical katha or discourse" },
        p: [{ hi: "संगीतमय कथा में भजन और वाद्य मंडली होती है, जिसके लिए बड़ा मंच और अच्छा साउंड चाहिए। पहले तय करें कि आपके आयोजन के लिए कौन-सा रूप उपयुक्त है।", en: "A musical katha includes bhajans and a band of musicians, which needs a larger stage and better sound. Decide which format suits your event." }],
      },
      {
        h: { hi: "5. तिथि और दिनों की लचीलापन", en: "5. Dates and flexibility" },
        p: [{ hi: "लोकप्रिय कथा वाचकों की तिथियाँ पहले भर जाती हैं। दो विकल्प रखें और पूछें कि सात दिन या नौ दिन में से क्या संभव है।", en: "Popular kathavachaks are booked early. Offer two date options and ask whether seven or nine days is possible." }],
      },
      {
        h: { hi: "6. व्यवस्थाएँ पहले स्पष्ट करें", en: "6. Agree arrangements up front" },
        list: [
          { hi: "टीम में कितने सदस्य होंगे", en: "How many people travel with the team" },
          { hi: "ठहरने, भोजन और यात्रा की व्यवस्था कौन करेगा", en: "Who arranges stay, meals and travel" },
          { hi: "मंच, साउंड और लाइव प्रसारण की आवश्यकताएँ", en: "Stage, sound and live-stream needs" },
          { hi: "कलश यात्रा और पूर्णाहुति की सामग्री सूची", en: "The items list for kalash yatra and purnahuti" },
        ],
      },
      {
        h: { hi: "7. लिखित पुष्टि", en: "7. Written confirmation" },
        p: [{ hi: "तिथि, स्थान और व्यवस्थाओं पर सहमति होने के बाद संदेश या पत्र से लिखित पुष्टि लें। इससे बाद में भ्रम नहीं होता।", en: "Once dates, place and arrangements are agreed, get a written confirmation by message or letter so nothing is misunderstood later." }],
      },
    ],
    faq: [
      { q: { hi: "कथा वाचक का नंबर कहाँ मिलेगा?", en: "Where do I find a kathavachak's number?" }, a: { hi: "उनकी आधिकारिक वेबसाइट या आधिकारिक YouTube चैनल के विवरण में। बाल व्यास मानस जी महाराज का कार्यालय नंबर इस वेबसाइट के कथा आयोजन पेज पर है।", en: "On their official website or in the description of their official YouTube channel. Bal Vyas Manas Ji Maharaj's office number is on the booking page of this site." } },
      { q: { hi: "क्या अग्रिम राशि देनी होती है?", en: "Is an advance payment needed?" }, a: { hi: "यह कथा वाचक के कार्यालय से तय होता है। राशि केवल आधिकारिक माध्यम से और रसीद के साथ दें।", en: "That is agreed with the kathavachak's office. Pay only through official channels and get a receipt." } },
    ],
    related: ["sabse-achha-kathavachak-kaun", "bhagwat-katha-kharcha", "bhagwat-katha-ke-liye-tirth-sthan"],
  },
  {
    slug: "ram-katha-ya-bhagwat-katha",
    kind: "practical",
    approved: true,
    updated: "2026-12-07",
    title: { hi: "राम कथा या भागवत कथा: आयोजन के लिए कौन-सी कथा चुनें?", en: "Ram Katha or Bhagwat Katha: which should you host?" },
    description: {
      hi: "श्रीराम कथा और श्रीमद् भागवत कथा में क्या अंतर है? आधार ग्रंथ, दिन, प्रसंग और अवसर: अपने आयोजन के लिए सही कथा चुनने में मदद।",
      en: "What is the difference between Shri Ram Katha and Shrimad Bhagwat Katha? Source text, days, episodes and occasions, to help you choose.",
    },
    summary: {
      hi: "दोनों कथाएँ भक्ति की परंपरा का हिस्सा हैं, पर उनके आधार ग्रंथ और प्रसंग अलग हैं। यह तुलना आयोजकों को निर्णय लेने में मदद करती है।",
      en: "Both belong to the bhakti tradition, but their source texts and episodes differ. This comparison helps organisers decide.",
    },
    blocks: [
      {
        h: { hi: "मुख्य अंतर एक नज़र में", en: "The main differences at a glance" },
        list: [
          { hi: "श्रीराम कथा: आधार गोस्वामी तुलसीदास कृत श्रीरामचरितमानस; भगवान श्रीराम का जीवन", en: "Shri Ram Katha: based on Goswami Tulsidas's Shri Ramcharitmanas; the life of Lord Ram" },
          { hi: "श्रीमद् भागवत कथा: आधार श्रीमद् भागवत महापुराण; भगवान के अवतार और श्रीकृष्ण लीला", en: "Shrimad Bhagwat Katha: based on the Shrimad Bhagwat Mahapuran; the avatars and Shri Krishna's leelas" },
          { hi: "अवधि: भागवत कथा प्रायः सात दिन; राम कथा प्रायः सात या नौ दिन", en: "Length: Bhagwat Katha usually seven days; Ram Katha usually seven or nine" },
        ],
      },
      {
        h: { hi: "अवसर के अनुसार", en: "By occasion" },
        p: [
          { hi: "कई स्थानों पर रामनवमी, नवरात्रि या मंदिर प्राण प्रतिष्ठा पर राम कथा, और जन्माष्टमी, पितृ पक्ष या पारिवारिक संकल्प पर भागवत कथा कराई जाती है। यह स्थानीय परंपरा पर निर्भर करता है, इसलिए अपने क्षेत्र के बुज़ुर्गों और कथा वाचक के कार्यालय से सलाह लें।", en: "In many places Ram Katha is held around Ram Navami, Navratri or a temple consecration, and Bhagwat Katha around Janmashtami, Pitru Paksha or a family vow. Local custom decides, so ask elders and the kathavachak's office." },
        ],
      },
      {
        h: { hi: "आयोजन के लिहाज़ से", en: "From an organiser's view" },
        p: [
          { hi: "दोनों कथाओं की व्यवस्थाएँ लगभग समान हैं: पंडाल, व्यासपीठ, साउंड, कलश यात्रा और समापन पर भंडारा। भागवत कथा में श्रीकृष्ण जन्मोत्सव, गोवर्धन पूजा और रुक्मिणी विवाह जैसे उत्सव के दिन होते हैं, जिनके लिए सजावट और प्रसाद की अतिरिक्त तैयारी करें।", en: "The arrangements are much the same: pandal, vyaspeeth, sound, kalash yatra and a closing bhandara. A Bhagwat Katha has festive days such as Krishna Janmotsav, Govardhan puja and Rukmini vivah, which need extra decoration and prasad." },
        ],
      },
    ],
    faq: [
      { q: { hi: "क्या बाल व्यास मानस जी महाराज दोनों कथाएँ करते हैं?", en: "Does Bal Vyas Manas Ji Maharaj hold both?" }, a: { hi: "हाँ। उनके YouTube चैनल पर श्रीमद् भागवत कथा और श्रीराम कथा दोनों की पूरी रिकॉर्डिंग उपलब्ध है।", en: "Yes. His YouTube channel has full recordings of both Shrimad Bhagwat Katha and Shri Ram Katha." } },
    ],
    related: ["katha-vachak-kaise-chunen", "bhagwat-katha-aayojan-kaise-karen", "bhagwat-katha-kitne-din-ki-hoti-hai"],
  },
  {
    slug: "pandal-aur-sound-vyavastha",
    kind: "practical",
    approved: true,
    updated: "2026-12-07",
    title: { hi: "कथा के लिए पंडाल, मंच और साउंड की व्यवस्था कैसे करें", en: "Pandal, stage and sound for a katha: a practical guide" },
    description: {
      hi: "भागवत कथा या राम कथा के लिए पंडाल का आकार, व्यासपीठ, बैठक, साउंड, बिजली और बारिश-धूप से बचाव: आयोजकों के लिए व्यावहारिक सुझाव।",
      en: "Pandal size, vyaspeeth, seating, sound, power and weather cover for a Bhagwat or Ram Katha: practical tips for organisers.",
    },
    summary: {
      hi: "अच्छी कथा के लिए श्रोताओं का आराम और साफ़ आवाज़ सबसे ज़रूरी है। पंडाल और साउंड वाले से बात करने से पहले यह पढ़ें।",
      en: "Comfortable listeners and clear sound matter most. Read this before you talk to the pandal and sound contractors.",
    },
    blocks: [
      {
        h: { hi: "पंडाल का आकार", en: "Pandal size" },
        p: [{ hi: "अनुमानित श्रोता संख्या से शुरू करें और ज़मीन पर बैठने के लिए प्रति व्यक्ति लगभग आधा से एक वर्ग मीटर जगह मानें, साथ में चलने के रास्ते अलग रखें। सटीक माप पंडाल वाले से स्थान देखकर तय कराएँ।", en: "Start from the expected audience and allow roughly half to one square metre per person seated on the ground, plus separate walkways. Have the contractor measure the actual site." }],
      },
      {
        h: { hi: "व्यासपीठ और मंच", en: "Vyaspeeth and stage" },
        list: [
          { hi: "व्यासपीठ इतनी ऊँची कि पीछे बैठे श्रोता भी देख सकें", en: "A vyaspeeth high enough for the back rows to see" },
          { hi: "संगीतमय कथा में वाद्य मंडली के लिए अलग हिस्सा", en: "Separate space for the musicians in a musical katha" },
          { hi: "मंच तक सुरक्षित सीढ़ियाँ और पीछे से अलग रास्ता", en: "Safe steps and a separate back entrance to the stage" },
          { hi: "झाँकी या उत्सव के दिनों के लिए मंच के पास अतिरिक्त जगह", en: "Extra space near the stage for festival days and tableaux" },
        ],
      },
      {
        h: { hi: "साउंड", en: "Sound" },
        p: [{ hi: "स्पीकर पंडाल में बराबर दूरी पर लगें ताकि आगे बहुत तेज़ और पीछे धीमा न लगे। कथा वाचक और गायकों के लिए वायरलेस माइक, और एक अतिरिक्त माइक हमेशा तैयार रखें। हर दिन कथा से पहले साउंड जाँच करें।", en: "Spread speakers evenly so it is not too loud at the front and faint at the back. Keep wireless mics for the speaker and singers, plus a spare. Do a sound check before every session." }],
      },
      {
        h: { hi: "बिजली, मौसम और सुरक्षा", en: "Power, weather and safety" },
        list: [
          { hi: "जनरेटर का बैकअप, ताकि बिजली जाने पर कथा न रुके", en: "Generator back-up so the katha does not stop in a power cut" },
          { hi: "गर्मी में पंखे या कूलर, सर्दी में साइड कवर", en: "Fans or coolers in summer, side covers in winter" },
          { hi: "बारिश के मौसम में वाटरप्रूफ छत और ऊँचा फ़र्श", en: "A waterproof roof and raised floor in the rainy season" },
          { hi: "तारों को ढककर रखें; अग्निशामक यंत्र मंच और रसोई के पास", en: "Cover all cables; fire extinguishers near the stage and kitchen" },
        ],
      },
    ],
    faq: [
      { q: { hi: "लाइव प्रसारण के लिए क्या अलग चाहिए?", en: "What extra is needed for a live stream?" }, a: { hi: "स्थिर इंटरनेट, साउंड मिक्सर से सीधा ऑडियो और मंच के सामने कैमरे की जगह। विस्तार से लाइव प्रसारण मार्गदर्शिका देखें।", en: "Stable internet, a direct audio feed from the mixer and a camera spot facing the stage. See the live-streaming guide for details." } },
    ],
    related: ["katha-ka-live-prasaran", "bhagwat-katha-vyavastha-suchi", "bhagwat-katha-aayojan-kaise-karen"],
  },
  {
    slug: "katha-ka-live-prasaran",
    kind: "practical",
    approved: true,
    updated: "2026-12-07",
    title: { hi: "कथा का लाइव प्रसारण कैसे करें: आयोजकों के लिए आसान तरीका", en: "How to live stream a katha: a simple guide for organisers" },
    description: {
      hi: "भागवत कथा या राम कथा का YouTube और Facebook पर लाइव प्रसारण कैसे करें: इंटरनेट, कैमरा, ऑडियो, शीर्षक और सही चैनल पर प्रसारण।",
      en: "How to stream a Bhagwat or Ram Katha live on YouTube and Facebook: internet, camera, audio, titles and the right channel.",
    },
    summary: {
      hi: "लाइव प्रसारण से वे भक्त भी कथा सुन पाते हैं जो पंडाल तक नहीं आ सकते। सही तैयारी से प्रसारण बिना रुकावट चलता है।",
      en: "A live stream brings the katha to devotees who cannot come. Good preparation keeps it running smoothly.",
    },
    blocks: [
      {
        h: { hi: "पहले कथा वाचक के कार्यालय से बात करें", en: "Check with the kathavachak's office first" },
        p: [{ hi: "कई कथा वाचक अपने आधिकारिक चैनल से ही प्रसारण करते हैं। बाल व्यास मानस जी महाराज की कथाएँ उनके आधिकारिक YouTube चैनल @balvyasmanasji पर प्रसारित होती हैं। तय करें कि प्रसारण कौन करेगा और किस चैनल पर, ताकि एक ही कथा के कई अधूरे प्रसारण न हों।", en: "Many kathavachaks stream only from their official channel. Bal Vyas Manas Ji Maharaj's kathas stream on his official YouTube channel, @balvyasmanasji. Agree who streams and on which channel, so the katha is not split across several partial streams." }],
      },
      {
        h: { hi: "ज़रूरी उपकरण", en: "Equipment" },
        list: [
          { hi: "स्थिर इंटरनेट: ब्रॉडबैंड, या दो अलग कंपनियों के मोबाइल डेटा", en: "Stable internet: broadband, or mobile data from two different providers" },
          { hi: "मंच के सामने ऊँचाई पर कैमरा या अच्छा मोबाइल, ट्राइपॉड के साथ", en: "A camera or good phone on a tripod, raised and facing the stage" },
          { hi: "साउंड मिक्सर से सीधा ऑडियो; पंडाल का शोर नहीं", en: "Audio straight from the sound mixer, not room noise" },
          { hi: "बिजली बैकअप और चार्जर", en: "Power back-up and chargers" },
        ],
      },
      {
        h: { hi: "शीर्षक और विवरण", en: "Title and description" },
        p: [{ hi: "हर दिन का शीर्षक एक ही ढाँचे में रखें: दिन, कथा का नाम, गाँव या शहर, ज़िला और कथा वाचक का पूरा नाम। विवरण में तिथियाँ, स्थान और आयोजक का नाम लिखें। इससे लोग खोजकर कथा तक पहुँचते हैं।", en: "Use the same title pattern every day: day number, katha name, village or town, district and the kathavachak's full name. Put dates, venue and organiser in the description so people can find it." }],
      },
      {
        h: { hi: "प्रचार", en: "Sharing" },
        p: [{ hi: "लाइव लिंक को कथा के वेब पेज, WhatsApp समूहों और पोस्टर पर QR कोड के रूप में दें। कथा के बाद रिकॉर्डिंग को एक प्लेलिस्ट में रखें।", en: "Share the live link on the katha's web page, in WhatsApp groups and as a QR code on posters. After the katha, keep the recordings in one playlist." }],
      },
    ],
    faq: [
      { q: { hi: "आज की लाइव कथा कहाँ देखें?", en: "Where can I watch today's live katha?" }, a: { hi: "इस वेबसाइट के मुख्य पृष्ठ पर लाइव पट्टी और कथा के पेज पर लाइव लिंक दिया जाता है, और आधिकारिक YouTube चैनल पर।", en: "The live bar on this site's home page, the live link on the katha's page, and the official YouTube channel." } },
    ],
    related: ["pandal-aur-sound-vyavastha", "bhagwat-katha-vyavastha-suchi", "katha-vachak-kaise-chunen"],
  },
  {
    slug: "sabse-achha-kathavachak-kaun",
    kind: "practical",
    approved: true,
    updated: "2026-12-22",
    title: { hi: "सबसे अच्छा कथावाचक कौन? भारत में सही कथावाचक की पहचान", en: "Who is the best kathavachak in India? How to tell for your katha" },
    description: {
      hi: "भारत के प्रसिद्ध और सबसे अच्छे कथावाचक कौन हैं? कोई आधिकारिक सूची नहीं होती। जानें कि आपकी कथा के लिए सबसे अच्छा कथावाचक किन बातों से पहचाना जाता है।",
      en: "Who are the best and most famous kathavachaks in India? There is no official ranking. Here is what actually makes a kathavachak the best choice for your katha.",
    },
    summary: {
      hi: "“सबसे अच्छा कथावाचक कौन है” यह प्रश्न बहुत लोग पूछते हैं। सच यह है कि कोई आधिकारिक सूची या रैंकिंग नहीं होती। आपके आयोजन के लिए सबसे अच्छा वही है जिसकी विद्या, परंपरा, कथा-शैली और व्यवहार आपके श्रोताओं के अनुकूल हो।",
      en: "Many people search for the best kathavachak in India. The honest answer is that there is no official list or ranking. The best kathavachak for your event is the one whose learning, tradition, style and conduct suit your audience.",
    },
    blocks: [
      {
        h: { hi: "कोई “टॉप 10” सूची आधिकारिक क्यों नहीं होती", en: "Why no “top 10” list is official" },
        p: [
          { hi: "इंटरनेट पर “टॉप 10 कथावाचक” जैसी कई सूचियाँ मिलती हैं, पर वे प्रायः YouTube पर देखे जाने की संख्या या लेखक की पसंद पर बनी होती हैं। कथा कोई प्रतियोगिता नहीं है। भारत में सैकड़ों विद्वान कथावाचक हैं, जिनमें से बहुत से टीवी पर नहीं आते, फिर भी गाँव-गाँव में वर्षों से श्रद्धा से कथा कहते हैं।", en: "You will find many “top 10 kathavachak” lists online, but they are usually based on YouTube views or the writer's own taste. A katha is not a contest. India has hundreds of learned kathavachaks, many of whom never appear on TV yet have told katha with devotion in village after village for years." },
          { hi: "पूज्य मोरारी बापू और पूज्य रमेशभाई ओझा जैसे वरिष्ठ संत दशकों से कथा परंपरा के आदर्श रहे हैं। उनके मंचों से नई पीढ़ी के अनेक कथावाचकों ने सीखा है।", en: "Senior saints such as Pujya Morari Bapu and Pujya Rameshbhai Oza have been models of the katha tradition for decades, and many younger kathavachaks have learned from their stages." },
        ],
      },
      {
        h: { hi: "सबसे अच्छे कथावाचक की 6 पहचान", en: "Six marks of a truly good kathavachak" },
        list: [
          { hi: "शास्त्रीय शिक्षा: गुरुकुल या संस्कृत विद्यालय में व्याकरण, पुराण और रामायण-भागवत का अध्ययन।", en: "Traditional learning: grammar, the Puranas, the Ramayana and the Bhagwat studied in a gurukul or Sanskrit school." },
          { hi: "गुरु परंपरा: किसी गुरु के सान्निध्य में कथा कहना सीखा हो।", en: "A guru lineage: they learned to tell katha at a guru's side." },
          { hi: "प्रमाण: पिछली कथाओं की पूरी रिकॉर्डिंग, केवल छोटे वीडियो नहीं।", en: "Evidence: full recordings of past kathas, not just short clips." },
          { hi: "भाषा और शैली: आपके क्षेत्र की बोली समझते हों और कथा को जीवन से जोड़ते हों।", en: "Language and style: they understand your region's speech and connect the katha to daily life." },
          { hi: "व्यवहार: आयोजकों और श्रोताओं के साथ सरलता, समय का पालन, और पैसे के विषय में पारदर्शिता।", en: "Conduct: simplicity with organisers and listeners, keeping time, and openness about money." },
          { hi: "सेवा: कथा के साथ गौ सेवा, शिक्षा या समाज सेवा का काम।", en: "Service: work in gau seva, education or social service alongside the katha." },
        ],
      },
      {
        h: { hi: "प्रसिद्धि और गुणवत्ता एक बात नहीं", en: "Fame and quality are not the same thing" },
        p: [{ hi: "बहुत प्रसिद्ध कथावाचकों की तिथियाँ वर्षों पहले भर जाती हैं, और बड़े आयोजन की व्यवस्था भी बड़ी होती है। छोटे गाँव या मंदिर के लिए ऐसा कथावाचक अधिक उपयुक्त हो सकता है जो आपके क्षेत्र में पहले कथा कर चुका हो, जिसकी तिथि मिल सके, और जिसकी कथा की पूरी रिकॉर्डिंग आप पहले सुन सकें।", en: "The most famous kathavachaks are booked years ahead, and their events need large arrangements. For a village or temple, a better fit may be a kathavachak who has already held kathas in your region, who has dates free, and whose full kathas you can listen to first." }],
      },
      {
        h: { hi: "बाल व्यास मानस जी महाराज के बारे में तथ्य", en: "Facts about Bal Vyas Manas Ji Maharaj" },
        p: [{ hi: "हम आपको स्वयं परखने के लिए तथ्य देते हैं, दावे नहीं:", en: "We give you facts to judge for yourself, not claims:" }],
        list: [
          { hi: "दिल्ली, हरिद्वार और वाराणसी के गुरुकुलों में शिक्षा; पूरी श्रीमद्भगवद्गीता कंठस्थ; शास्त्री और आचार्य की उपाधि।", en: "Educated in gurukuls in Delhi, Haridwar and Varanasi; knows the whole Bhagavad Gita by heart; Shastri and Acharya degrees." },
          { hi: "2009 में गीता प्रवचन के लिए ब्रज के विद्वानों द्वारा “बाल व्यास” की उपाधि।", en: "Given the title “Bal Vyas” by Braj scholars in 2009 for Gita pravachan." },
          { hi: "2021 से 32 कथाओं की दिन-प्रतिदिन रिकॉर्डिंग आधिकारिक YouTube चैनल पर: बिहार, उत्तर प्रदेश, मध्य प्रदेश, दिल्ली, हरियाणा, राजस्थान और उत्तराखंड में।", en: "Day-by-day recordings of 32 kathas since 2021 on the official YouTube channel, across Bihar, Uttar Pradesh, Madhya Pradesh, Delhi, Haryana, Rajasthan and Uttarakhand." },
          { hi: "नीदरलैंड, इंडोनेशिया, मॉरीशस, सूरीनाम, वियतनाम और लंदन में कथा-प्रवचन।", en: "Katha and pravachan in the Netherlands, Indonesia, Mauritius, Suriname, Vietnam and London." },
          { hi: "वृंदावन में अनाथाश्रम सेवा (2016–2020), जिसके लिए राष्ट्रपति जी ने सम्मानित किया।", en: "Ran an orphanage in Vrindavan (2016–2020), for which the President of India honoured him." },
        ],
        links: [
          { label: { hi: "पूरा परिचय", en: "Full biography" }, path: "/about" },
          { label: { hi: "सभी कथाएँ और रिकॉर्डिंग", en: "All kathas and recordings" }, path: "/events" },
        ],
      },
      {
        h: { hi: "निर्णय कैसे लें", en: "How to decide" },
        list: [
          { hi: "दो-तीन कथावाचकों की एक-एक पूरी दिन की कथा परिवार या समिति के साथ सुनें।", en: "Listen to one full day of katha by two or three kathavachaks with your family or committee." },
          { hi: "आपके ज़िले में जिन्होंने कथा कराई है, उन आयोजकों से बात करें।", en: "Talk to organisers in your district who have hosted them." },
          { hi: "केवल आधिकारिक नंबर या वेबसाइट से संपर्क करें, बिचौलियों से नहीं।", en: "Contact only through the official number or website, never through middlemen." },
        ],
        links: [{ label: { hi: "कथा वाचक कैसे चुनें: 7 बातें", en: "How to choose a kathavachak: 7 checks" }, path: "/guide/katha-vachak-kaise-chunen" }],
      },
    ],
    faq: [
      { q: { hi: "भारत में सबसे अच्छा कथावाचक कौन है?", en: "Who is the best kathavachak in India?" }, a: { hi: "कोई आधिकारिक रैंकिंग नहीं है। आपके आयोजन के लिए वही सबसे अच्छा है जिसकी शिक्षा, गुरु परंपरा, पिछली कथाएँ और व्यवहार आप परख सकें और जो आपके श्रोताओं की भाषा में कथा कहे।", en: "There is no official ranking. The best for your event is the one whose learning, guru lineage, past kathas and conduct you can verify, and who tells katha in your audience's language." } },
      { q: { hi: "प्रसिद्ध कथावाचकों की सूची कहाँ मिलेगी?", en: "Where can I find a list of famous kathavachaks?" }, a: { hi: "ऑनलाइन सूचियाँ प्रायः लोकप्रियता पर आधारित होती हैं। बेहतर है कि आप जिन कथावाचकों पर विचार कर रहे हैं, उनकी आधिकारिक वेबसाइट और पूरी कथाओं की रिकॉर्डिंग देखें।", en: "Online lists are usually based on popularity. It is better to look at the official websites and full recordings of the kathavachaks you are considering." } },
      { q: { hi: "कथावाचक का अर्थ क्या है?", en: "What does kathavachak mean in English?" }, a: { hi: "कथावाचक वह विद्वान है जो रामायण, भागवत या पुराणों की कथा श्रोताओं को सुनाता और समझाता है। व्यासपीठ पर बैठने के कारण उन्हें व्यास भी कहा जाता है।", en: "A kathavachak is a scholar who narrates and explains the stories of the Ramayana, the Bhagwat or the Puranas to an audience. Because they sit on the vyaspeeth, they are also called Vyas." } },
      { q: { hi: "युवा कथावाचक चुनना ठीक है?", en: "Is it fine to choose a young kathavachak?" }, a: { hi: "हाँ, यदि उनकी शास्त्रीय शिक्षा और गुरु परंपरा ठोस है। “बाल व्यास” की उपाधि कम आयु में ही कथा-प्रवचन की योग्यता को दर्शाती है।", en: "Yes, if their traditional learning and guru lineage are sound. The title “Bal Vyas” itself marks someone who showed the ability to give katha at a young age." } },
    ],
    related: ["katha-vachak-kaise-chunen", "bal-vyas-kaun-hote-hain", "kathavachak-kaise-bane"],
  },
  {
    slug: "kathavachak-kaise-bane",
    kind: "practical",
    approved: true,
    updated: "2026-12-22",
    title: { hi: "कथावाचक कैसे बनें: शिक्षा, गुरु और अभ्यास का मार्ग", en: "How to become a kathavachak: learning, guru and practice" },
    description: {
      hi: "भागवत या राम कथा वाचक कैसे बनें? गुरुकुल शिक्षा, संस्कृत, गुरु परंपरा, कंठस्थ अभ्यास और पहली कथा तक का मार्ग, एक कथावाचक के अपने अनुभव से।",
      en: "How to become a Bhagwat or Ram katha vachak: gurukul study, Sanskrit, a guru, memorisation and the road to your first katha, from a kathavachak's own path.",
    },
    summary: {
      hi: "कथावाचक बनना कोई कोर्स पूरा करना नहीं, वर्षों की साधना है। यहाँ वह मार्ग है जिससे पारंपरिक कथावाचक बनते हैं, और बाल व्यास मानस जी महाराज ने यह मार्ग कैसे तय किया।",
      en: "Becoming a kathavachak is not a course you finish but years of sadhana. Here is the path traditional kathavachaks take, and how Bal Vyas Manas Ji Maharaj walked it.",
    },
    blocks: [
      {
        h: { hi: "1. संस्कृत और व्याकरण की नींव", en: "1. A foundation in Sanskrit and grammar" },
        p: [{ hi: "कथा मूल ग्रंथ पर टिकी होती है, इसलिए श्लोकों को शुद्ध पढ़ना और समझना पहली आवश्यकता है। पारंपरिक मार्ग गुरुकुल या संस्कृत विद्यालय में प्रथमा से शुरू होता है, जहाँ पाणिनि की अष्टाध्यायी और सिद्धांत कौमुदी जैसे ग्रंथ पढ़ाए जाते हैं। आगे शास्त्री और आचार्य की उपाधियाँ संस्कृत विश्वविद्यालयों से मिलती हैं।", en: "A katha stands on its source text, so reading and understanding the verses correctly comes first. The traditional path begins at Prathama in a gurukul or Sanskrit school, with texts such as Panini's Ashtadhyayi and the Siddhanta Kaumudi. Shastri and Acharya degrees from Sanskrit universities follow." }],
      },
      {
        h: { hi: "2. गुरु के सान्निध्य में ग्रंथ अध्ययन", en: "2. Studying the texts with a guru" },
        p: [{ hi: "पुराण, वाल्मीकि रामायण, श्रीरामचरितमानस और श्रीमद्भागवत का अध्ययन गुरु से परंपरागत रूप से होता है। गुरु केवल अर्थ नहीं सिखाते, कथा कहने का ढंग, मर्यादा और व्यासपीठ का आचरण भी सिखाते हैं।", en: "The Puranas, the Valmiki Ramayana, the Ramcharitmanas and the Shrimad Bhagwat are studied with a guru in the traditional way. A guru teaches not only meaning but how to tell katha, its discipline and how to conduct oneself on the vyaspeeth." }],
      },
      {
        h: { hi: "3. कंठस्थ और नित्य अभ्यास", en: "3. Memorisation and daily practice" },
        list: [
          { hi: "गीता, स्तुतियाँ और प्रमुख प्रसंगों के श्लोक कंठस्थ करें।", en: "Learn the Gita, the main stutis and the verses of key episodes by heart." },
          { hi: "रोज़ ज़ोर से पाठ करें और अपनी आवाज़ रिकॉर्ड करके सुनें।", en: "Recite aloud every day and record yourself to listen back." },
          { hi: "भजन और संगीत सीखें; संगीतमय कथा में यह आवश्यक है।", en: "Learn bhajans and music; a musical katha depends on them." },
          { hi: "बड़े कथावाचकों की पूरी कथाएँ सुनें, केवल अंश नहीं।", en: "Listen to complete kathas by senior speakers, not just excerpts." },
        ],
      },
      {
        h: { hi: "4. छोटे मंच से शुरुआत", en: "4. Start on small stages" },
        p: [{ hi: "पहले गीता प्रवचन, सत्संग या मंदिर की छोटी सभा में बोलें। संघर्ष के दिनों में मानस जी महाराज ने वाराणसी में साइकिल से जाकर दुर्गा पाठ किया और गीता प्रवचन से जो कथाएँ मिलीं, उनसे आगे बढ़े। 2009 में डेहरी-ऑन-सोन में वाल्मीकि रामायण पर राम कथा और चंदौली के एक गाँव में पहली भागवत कथा उनके जीवन का पहला पड़ाव बनी।", en: "Begin with Gita pravachan, satsang or a small temple gathering. In his years of struggle in Varanasi, Manas Ji Maharaj cycled across the city to recite the Durga Path and grew through the kathas his Gita pravachan brought him. In 2009 a Ram Katha on the Valmiki Ramayana at Dehri-on-Sone and his first Bhagwat Katha in a village in Chandauli became the first milestones of his life." }],
        links: [{ label: { hi: "उनकी पूरी जीवन यात्रा", en: "His full story" }, path: "/about" }],
      },
      {
        h: { hi: "5. आधुनिक शिक्षा भी साथ रखें", en: "5. Keep up modern education too" },
        p: [{ hi: "आज का श्रोता युवा भी है और पढ़ा-लिखा भी। मानस जी महाराज ने शास्त्री-आचार्य के बाद अंग्रेज़ी में स्नातकोत्तर किया और JNU में हिंदी दर्शन का अध्ययन किया। ऐसी शिक्षा कथा को आज के जीवन से जोड़ने में मदद करती है।", en: "Today's listeners are young and educated too. After Shastri and Acharya, Manas Ji Maharaj took a postgraduate degree in English and studied Hindi philosophy at JNU. Such learning helps connect the katha to life today." }],
      },
      {
        h: { hi: "क्या न करें", en: "What to avoid" },
        list: [
          { hi: "बिना ग्रंथ पढ़े केवल वीडियो देखकर व्यासपीठ पर न बैठें।", en: "Do not take the vyaspeeth having only watched videos, without studying the text." },
          { hi: "प्रसिद्धि के लिए शास्त्र से हटकर बातें न कहें।", en: "Do not say things beyond the scriptures for the sake of fame." },
          { hi: "कथा को व्यापार न बनाएँ; आयोजकों से पारदर्शी रहें।", en: "Do not turn katha into a business; be open with organisers." },
        ],
      },
    ],
    faq: [
      { q: { hi: "कथावाचक बनने में कितना समय लगता है?", en: "How long does it take to become a kathavachak?" }, a: { hi: "पारंपरिक मार्ग में गुरुकुल शिक्षा और गुरु के साथ अध्ययन में कई वर्ष लगते हैं। कोई निश्चित अवधि नहीं; यह साधना और अभ्यास पर निर्भर है।", en: "On the traditional path, gurukul study and learning with a guru take many years. There is no fixed time; it depends on sadhana and practice." } },
      { q: { hi: "क्या कथावाचक बनने के लिए कोई कोर्स है?", en: "Is there a course to become a kathavachak?" }, a: { hi: "संस्कृत विश्वविद्यालयों की शास्त्री और आचार्य उपाधियाँ शास्त्रीय नींव देती हैं, पर कथा कहना मूल रूप से गुरु परंपरा से ही सीखा जाता है।", en: "Shastri and Acharya degrees from Sanskrit universities give the scholarly foundation, but telling katha is learned mainly in a guru tradition." } },
      { q: { hi: "क्या कम उम्र में कथा कह सकते हैं?", en: "Can someone tell katha at a young age?" }, a: { hi: "हाँ, यदि शिक्षा ठोस हो। “बाल व्यास” की उपाधि ऐसे ही युवा वक्ताओं को दी जाती है।", en: "Yes, if the learning is sound. The title “Bal Vyas” is given to just such young speakers." } },
    ],
    related: ["bal-vyas-kaun-hote-hain", "sabse-achha-kathavachak-kaun", "ram-katha-ya-bhagwat-katha"],
  },
  {
    slug: "bal-vyas-kaun-hote-hain",
    kind: "practical",
    approved: true,
    updated: "2026-12-22",
    title: { hi: "बाल व्यास कौन होते हैं? उपाधि का अर्थ और परंपरा", en: "What is a Bal Vyas? Meaning of the title and the tradition" },
    description: {
      hi: "बाल व्यास का अर्थ क्या है, यह उपाधि किसे और क्यों दी जाती है, और व्यासपीठ की परंपरा। साथ में बाल व्यास मानस जी महाराज को यह उपाधि कैसे मिली।",
      en: "What Bal Vyas means, who is given the title and why, and the tradition of the vyaspeeth, with how Bal Vyas Manas Ji Maharaj received it.",
    },
    summary: {
      hi: "कथा जगत में बहुत से वक्ताओं के नाम के आगे “बाल व्यास” लिखा दिखता है। यह कोई जाति या पद नहीं, बल्कि कम आयु में कथा-प्रवचन की योग्यता का सम्मान है।",
      en: "In the katha world you see “Bal Vyas” before many speakers' names. It is not a caste or a post but an honour for showing the ability to give katha at a young age.",
    },
    blocks: [
      {
        h: { hi: "शब्द का अर्थ", en: "What the words mean" },
        p: [{ hi: "“बाल” का अर्थ है कम आयु का, और “व्यास” उस वक्ता को कहते हैं जो व्यासपीठ पर बैठकर कथा कहता है। व्यासपीठ का नाम महर्षि वेदव्यास के नाम पर है, जिन्हें परंपरा में पुराणों का रचयिता माना जाता है। इस प्रकार “बाल व्यास” का अर्थ हुआ: कम आयु में ही व्यासपीठ के योग्य वक्ता।", en: "“Bal” means young, and “Vyas” is the speaker who tells katha from the vyaspeeth. The vyaspeeth is named after Maharishi Ved Vyas, to whom tradition attributes the Puranas. So “Bal Vyas” means a speaker worthy of the vyaspeeth while still young." }],
      },
      {
        h: { hi: "यह उपाधि कौन देता है", en: "Who gives the title" },
        p: [{ hi: "यह किसी सरकारी संस्था की डिग्री नहीं है। प्रायः संतों, विद्वानों या धर्म सभा द्वारा किसी युवा वक्ता की विद्या और प्रवचन से प्रभावित होकर यह सम्मान दिया जाता है। समय के साथ यह नाम का हिस्सा बन जाता है, और वक्ता बड़े होने पर भी इसी नाम से जाने जाते हैं।", en: "It is not a degree from any official body. It is usually given by saints, scholars or a dharma sabha moved by a young speaker's learning and pravachan. Over time it becomes part of the name, and speakers keep it even as they grow older." }],
      },
      {
        h: { hi: "मानस जी महाराज को यह उपाधि कैसे मिली", en: "How Manas Ji Maharaj received it" },
        p: [{ hi: "2009 में गीता प्रवचन के लिए ब्रज क्षेत्र के विद्वानों की सभा ने खड़े होकर उन्हें माला पहनाई और घोषणा की, “यह मानस तिवारी नहीं, बाल व्यास मानस हैं।” तभी से वे बाल व्यास मानस जी महाराज के नाम से जाने जाते हैं।", en: "In 2009, after his Gita pravachan, an assembly of Braj scholars rose, garlanded him and declared, “This is not Manas Tiwari, this is Bal Vyas Manas.” He has been known as Bal Vyas Manas Ji Maharaj ever since." }],
        links: [{ label: { hi: "उनका परिचय", en: "About him" }, path: "/about" }],
      },
      {
        h: { hi: "एक बाल व्यास में क्या देखें", en: "What to look for in a Bal Vyas" },
        list: [
          { hi: "उपाधि के पीछे की शिक्षा: गुरुकुल, संस्कृत और ग्रंथ अध्ययन।", en: "The learning behind the title: gurukul, Sanskrit and study of the texts." },
          { hi: "पिछली कथाओं की पूरी रिकॉर्डिंग।", en: "Full recordings of past kathas." },
          { hi: "श्रोताओं और आयोजकों के प्रति विनम्रता।", en: "Humility towards listeners and organisers." },
        ],
        links: [{ label: { hi: "सबसे अच्छा कथावाचक कैसे पहचानें", en: "How to tell the best kathavachak" }, path: "/guide/sabse-achha-kathavachak-kaun" }],
      },
    ],
    faq: [
      { q: { hi: "बाल व्यास का मतलब क्या है?", en: "What does Bal Vyas mean?" }, a: { hi: "कम आयु में ही व्यासपीठ पर कथा कहने योग्य वक्ता। यह संतों या विद्वानों द्वारा दिया गया सम्मान है।", en: "A speaker fit to tell katha from the vyaspeeth while still young. It is an honour given by saints or scholars." } },
      { q: { hi: "क्या बाल व्यास कोई डिग्री है?", en: "Is Bal Vyas a degree?" }, a: { hi: "नहीं। शास्त्री और आचार्य जैसी डिग्रियाँ अलग होती हैं; बाल व्यास एक सम्मानसूचक उपाधि है।", en: "No. Degrees such as Shastri and Acharya are separate; Bal Vyas is an honorific title." } },
      { q: { hi: "बाल व्यास मानस जी महाराज की कथा कहाँ देखें?", en: "Where can I watch Bal Vyas Manas Ji Maharaj's katha?" }, a: { hi: "इस वेबसाइट के कथाएँ पेज पर हर कथा की दिन-प्रतिदिन रिकॉर्डिंग है, और लाइव कथा आधिकारिक YouTube चैनल @balvyasmanasji पर आती है।", en: "Every katha's day-by-day recordings are on this site's events page, and live kathas stream on the official YouTube channel @balvyasmanasji." } },
    ],
    related: ["sabse-achha-kathavachak-kaun", "kathavachak-kaise-bane", "katha-ka-live-prasaran"],
  },
  {
    slug: "bhagwat-katha-ke-liye-tirth-sthan",
    kind: "practical",
    approved: true,
    updated: "2026-12-22",
    title: { hi: "भागवत कथा के लिए भारत के प्रमुख तीर्थ स्थान", en: "The best places in India to hold a Bhagwat Katha" },
    description: {
      hi: "वृंदावन, अयोध्या, हरिद्वार, काशी, उज्जैन, विंध्याचल और नाथद्वारा जैसे तीर्थों में भागवत या राम कथा कराने की तैयारी: मौसम, भीड़, ठहरना और अनुमति।",
      en: "Planning a Bhagwat or Ram Katha at Vrindavan, Ayodhya, Haridwar, Kashi, Ujjain, Vindhyachal or Nathdwara: seasons, crowds, stay and permissions.",
    },
    summary: {
      hi: "बहुत से परिवार और समितियाँ कथा किसी तीर्थ में कराना चाहते हैं, ताकि कथा के साथ दर्शन भी हो। यहाँ प्रमुख तीर्थ और वहाँ आयोजन की व्यावहारिक बातें हैं, उन स्थानों के साथ जहाँ बाल व्यास मानस जी महाराज कथा कर चुके हैं।",
      en: "Many families and committees want to hold a katha at a tirth, so the katha comes with darshan. Here are the main pilgrimage towns and the practical side of hosting there, with the places where Bal Vyas Manas Ji Maharaj has already given katha.",
    },
    blocks: [
      {
        h: { hi: "वृंदावन और मथुरा", en: "Vrindavan and Mathura" },
        p: [{ hi: "श्रीकृष्ण की लीला भूमि होने से भागवत कथा के लिए वृंदावन सबसे अधिक चुना जाने वाला स्थान है। यहाँ अनेक आश्रम और धर्मशालाएँ कथा के लिए हॉल देती हैं। होली, जन्माष्टमी और कार्तिक में भीड़ बहुत रहती है, इसलिए तिथि और ठहरने की बुकिंग पहले करें। मानस जी महाराज ने 2021 की कुंभ बैठक में वृंदावन में कथा की, और 2016 से 2020 तक वहाँ अनाथाश्रम सेवा चलाई।", en: "As the land of Shri Krishna's leela, Vrindavan is the most chosen place for a Bhagwat Katha. Many ashrams and dharamshalas offer halls for katha. Holi, Janmashtami and Kartik bring very large crowds, so book dates and rooms early. Manas Ji Maharaj gave katha in Vrindavan at the 2021 Kumbh Baithak and ran an orphanage there from 2016 to 2020." }],
        links: [{ label: { hi: "वृंदावन कुंभ बैठक 2021", en: "Vrindavan Kumbh Baithak 2021" }, path: "/events/2021-03-vrindavan-kumbh-baithak-2021-bhagwat-katha" }],
      },
      {
        h: { hi: "अयोध्या", en: "Ayodhya" },
        p: [{ hi: "श्रीराम जन्मभूमि होने से राम कथा के लिए अयोध्या का विशेष महत्व है। मंदिर दर्शन के लिए आने वाली भीड़ बहुत बढ़ी है, इसलिए रामनवमी, दीपावली और सावन के आसपास होटल और धर्मशाला महीनों पहले बुक करें, और बड़े पंडाल के लिए स्थानीय प्रशासन की अनुमति पहले ले लें।", en: "As the birthplace of Shri Ram, Ayodhya holds a special place for Ram Katha. Visitor numbers have grown sharply, so book hotels and dharamshalas months ahead around Ram Navami, Diwali and Sawan, and get local permission early for a large pandal." }],
      },
      {
        h: { hi: "हरिद्वार, ऋषिकेश और देहरादून", en: "Haridwar, Rishikesh and Dehradun" },
        p: [{ hi: "गंगा तट पर कथा और गंगा आरती का संयोग इन स्थानों को लोकप्रिय बनाता है। आश्रमों में ठहरने और भोजन की सुविधा मिल जाती है। कांवड़ यात्रा और कुंभ के समय यातायात कठिन रहता है। मानस जी महाराज ने देहरादून के श्री टपकेश्वर महादेव मंदिर में भागवत कथा की है।", en: "Katha on the banks of the Ganga together with Ganga aarti makes these towns popular, and ashrams provide stay and meals. Traffic is hard during the Kanwar Yatra and Kumbh. Manas Ji Maharaj has given Bhagwat Katha at Shri Tapkeshwar Mahadev Mandir in Dehradun." }],
        links: [{ label: { hi: "टपकेश्वर, देहरादून 2024", en: "Tapkeshwar, Dehradun 2024" }, path: "/events/2024-05-tapkeshwar-dehradun-bhagwat-katha" }],
      },
      {
        h: { hi: "काशी, विंध्याचल और प्रयागराज", en: "Kashi, Vindhyachal and Prayagraj" },
        p: [{ hi: "काशी शास्त्र और कथा परंपरा का केंद्र है; मानस जी महाराज ने स्वयं वाराणसी के गुरुकुल में कथा परंपरा सीखी। माँ विंध्यवासिनी के धाम विंध्याचल में नवरात्र के समय भारी भीड़ होती है। वहाँ उनकी दो भागवत कथाओं की रिकॉर्डिंग इस साइट पर है।", en: "Kashi is a centre of scriptural learning and the katha tradition; Manas Ji Maharaj himself learned katha in a Varanasi gurukul. Vindhyachal, the dham of Maa Vindhyavasini, is very crowded during Navratri. Recordings of his two Bhagwat Kathas there are on this site." }],
        links: [
          { label: { hi: "विंध्याचल धाम 2024", en: "Vindhyachal Dham 2024" }, path: "/events/2024-01-vindhyachal-dham-bhagwat-katha" },
          { label: { hi: "विंध्याचल 2025", en: "Vindhyachal 2025" }, path: "/events/2025-01-vindhyachal-mirzapur-bhagwat-katha" },
        ],
      },
      {
        h: { hi: "उज्जैन और नाथद्वारा", en: "Ujjain and Nathdwara" },
        p: [{ hi: "महाकाल की नगरी उज्जैन में शिव महापुराण और भागवत कथा दोनों के लिए श्रद्धालु आते हैं; सावन और महाशिवरात्रि पर भीड़ सबसे अधिक होती है। राजस्थान का नाथद्वारा श्रीनाथजी के कारण वैष्णव श्रद्धालुओं का प्रमुख स्थान है। मानस जी महाराज ने महाकाल परिसर, उज्जैन में भागवत कथा और नाथद्वारा में राम कथा की है।", en: "Ujjain, Mahakal's city, draws devotees for both Shiv Mahapuran and Bhagwat Katha; crowds peak in Sawan and on Mahashivratri. Nathdwara in Rajasthan, home of Shrinathji, is a major place for Vaishnav devotees. Manas Ji Maharaj has given Bhagwat Katha at Mahakal Parisar in Ujjain and Ram Katha at Nathdwara." }],
        links: [
          { label: { hi: "महाकाल, उज्जैन 2023", en: "Mahakal, Ujjain 2023" }, path: "/events/2023-03-mahakal-ujjain-bhagwat-katha" },
          { label: { hi: "नाथद्वारा राम कथा 2026", en: "Nathdwara Ram Katha 2026" }, path: "/events/2026-03-nathdwara-ram-katha" },
        ],
      },
      {
        h: { hi: "तीर्थ में कथा: तैयारी सूची", en: "Holding a katha at a tirth: checklist" },
        list: [
          { hi: "स्थान: आश्रम या धर्मशाला का हॉल, या खुले पंडाल के लिए प्रशासन की अनुमति।", en: "Venue: an ashram or dharamshala hall, or administrative permission for an open pandal." },
          { hi: "मौसम: त्योहार और मेले के दिनों से बचें या बहुत पहले तैयारी करें।", en: "Season: avoid festival and fair days, or plan very early." },
          { hi: "यजमान परिवार और अतिथियों के ठहरने की व्यवस्था।", en: "Stay for the host family and guests." },
          { hi: "ध्वनि नियम: कई तीर्थों में रात में लाउडस्पीकर पर रोक होती है।", en: "Sound rules: many tirths restrict loudspeakers at night." },
          { hi: "लाइव प्रसारण, ताकि दूर के रिश्तेदार भी जुड़ सकें।", en: "A live stream, so relatives far away can join." },
        ],
        links: [
          { label: { hi: "व्यवस्था सूची", en: "Arrangements list" }, path: "/guide/bhagwat-katha-vyavastha-suchi" },
          { label: { hi: "कथा बुक करें", en: "Book a katha" }, path: "/katha-aayojan" },
        ],
      },
    ],
    faq: [
      { q: { hi: "भागवत कथा के लिए सबसे अच्छा स्थान कौन-सा है?", en: "What is the best place for a Bhagwat Katha?" }, a: { hi: "श्रीकृष्ण की लीला भूमि होने से वृंदावन सबसे अधिक चुना जाता है, पर कथा अपने गाँव, घर या मंदिर में भी उतनी ही फलदायी मानी जाती है। स्थान अपनी सुविधा और परिवार की उपस्थिति देखकर चुनें।", en: "Vrindavan is chosen most often as the land of Shri Krishna's leela, but a katha at your own village, home or temple is held to be just as blessed. Choose by convenience and who can attend." } },
      { q: { hi: "क्या मानस जी महाराज तीर्थ में कथा के लिए आते हैं?", en: "Does Manas Ji Maharaj give katha at tirths?" }, a: { hi: "हाँ। वृंदावन, उज्जैन, विंध्याचल, देहरादून और नाथद्वारा में उनकी कथाएँ हो चुकी हैं। तिथि के लिए कथा आयोजन पेज से कार्यालय से संपर्क करें।", en: "Yes. He has given katha in Vrindavan, Ujjain, Vindhyachal, Dehradun and Nathdwara. Contact the office through the booking page for dates." } },
    ],
    related: ["bhagwat-katha-aayojan-kaise-karen", "bhagwat-katha-vyavastha-suchi", "ram-katha-ya-bhagwat-katha"],
  },
  ...moreGuides,
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
/** Guides that may appear in search and the sitemap. */
export const indexableGuides = () => guides.filter((g) => g.approved);
