import type { L10n } from "@/i18n/config";

/**
 * Organiser guides: practical articles written from the keyword research (seo/03-*).
 * `approved` is the review gate from the SEO brief: a guide with religious or scriptural claims stays
 * out of search (noindex, left out of the sitemap) until Maharaj ji's office has read it. Flip it to
 * true only after that review. Practical guides (booking, costs, arrangements) make no scriptural claims.
 */
export type GuideBlock = { h: L10n; p?: L10n[]; list?: L10n[] };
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
    updated: "2026-12-06",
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
          { hi: "दक्षिणा, जो कथा वाचक के कार्यालय से आपसी बातचीत में तय होती है", en: "Dakshina, agreed in conversation with the kathavachak's office" },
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
      { q: { hi: "भागवत कथा कराने में कितना खर्चा आता है?", en: "How much does a Bhagwat Katha cost?" }, a: { hi: "यह आयोजन के आकार, दिनों, स्थान और व्यवस्थाओं पर निर्भर करता है, इसलिए कोई एक तय राशि नहीं है। अपने आयोजन का विवरण भेजें, कार्यालय आपको जानकारी देगा।", en: "It depends on the size, days, place and arrangements, so there is no single figure. Send your event's details and the office will advise." } },
      { q: { hi: "क्या कथा वाचक की दक्षिणा तय होती है?", en: "Is the kathavachak's dakshina fixed?" }, a: { hi: "दक्षिणा आयोजन की परिस्थिति के अनुसार कार्यालय से बातचीत में तय होती है।", en: "It is agreed with the office according to the event's circumstances." } },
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
    related: ["bhagwat-katha-aayojan-kaise-karen", "bhagwat-katha-kharcha", "ram-katha-ya-bhagwat-katha"],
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
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
/** Guides that may appear in search and the sitemap. */
export const indexableGuides = () => guides.filter((g) => g.approved);
