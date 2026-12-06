/**
 * Built-in content: the katha catalogue, seva and profile, plus the fallback calendar used when
 * the Studio is unreachable. Biography lines stay limited to verifiable facts until the office
 * supplies the real text (see README → Content needed).
 */
import type { Katha, KathaEvent, Profile, Seva, State } from "./types";
import aurangabadPoster from "@/assets/events/gau-samman-bhagwat-katha-aurangabad-2026.jpg";

export const profile: Profile = {
  name: { hi: "बाल व्यास मानस जी महाराज", en: "Bal Vyas Manas Ji Maharaj" },
  shortBio: {
    hi: "श्रीराम कथा एवं श्रीमद्भागवत कथा के माध्यम से देशभर में भक्ति, संस्कार और गौ सेवा का संदेश पहुँचाने वाले कथावाचक।",
    en: "A katha vyas carrying the message of devotion, sanskar and gau seva across India through Shri Ram Katha and Shrimad Bhagwat Katha.",
  },
  // Only facts verifiable from his official YouTube channel; the office's biography replaces this.
  bio: [
    {
      hi: "महाराज जी की कथाओं का सीधा प्रसारण उनके आधिकारिक यूट्यूब चैनल पर होता है, जो 2018 में आरंभ हुआ।",
      en: "Maharaj ji's kathas are streamed live on his official YouTube channel, started in 2018.",
    },
    {
      hi: "चैनल पर उत्तर प्रदेश, बिहार, मध्य प्रदेश, राजस्थान, हरियाणा, उत्तराखंड और दिल्ली में हुई कथाओं की पूरी रिकॉर्डिंग उपलब्ध है।",
      en: "It holds full recordings of kathas held in Uttar Pradesh, Bihar, Madhya Pradesh, Rajasthan, Haryana, Uttarakhand and Delhi.",
    },
  ],
  mission: [
    { hi: "श्रीराम कथा एवं श्रीमद्भागवत कथा द्वारा सनातन धर्म का प्रचार", en: "Spreading Sanatan Dharma through Shri Ram Katha and Shrimad Bhagwat Katha" },
    { hi: "गौ माता को राष्ट्रमाता का सम्मान दिलाने का अभियान", en: "Campaigning for Gau Mata to be honoured as Rashtramata" },
    { hi: "युवाओं और बच्चों में शिक्षा, संस्कार एवं संस्कृति का संचार", en: "Education, sanskar and culture for children and youth" },
    { hi: "गौ सेवा एवं मानव सेवा के प्रकल्प", en: "Gau seva and service to people in need" },
  ],
  // From the Dec 2026 Aurangabad poster (vishal, 2026-12-03). Email and UPI stay unset until the office confirms them.
  phone: "+916202721229",
  whatsapp: "916202721229",
  address: { hi: "कार्यालय: सेक्टर 3, ग्रेटर नोएडा, उत्तर प्रदेश (पुष्टि हेतु)", en: "Office: Sector 3, Greater Noida, Uttar Pradesh (to confirm)" },
  social: { youtube: "https://www.youtube.com/@balvyasmanasji" },
};

export const kathas: Katha[] = [
  {
    slug: "shri-ram-katha",
    name: { hi: "श्रीराम कथा", en: "Shri Ram Katha" },
    summary: {
      hi: "गोस्वामी तुलसीदास जी रचित श्रीरामचरितमानस पर आधारित संगीतमय कथा।",
      en: "A musical katha based on Goswami Tulsidas ji's Shri Ramcharitmanas.",
    },
    body: [
      {
        hi: "श्रीराम कथा में प्रभु श्रीराम के जीवन, मर्यादा और आदर्शों का भावपूर्ण वर्णन भजन-कीर्तन के साथ किया जाता है।",
        en: "Shri Ram Katha narrates the life, maryada and ideals of Prabhu Shri Ram, woven with bhajan and kirtan.",
      },
    ],
    days: 9,
    schedule: { hi: "प्रतिदिन, समय आयोजकों के साथ तय", en: "Daily, timings agreed with the organisers" },
    arrangements: [
      { hi: "पंडाल, मंच एवं ध्वनि व्यवस्था", en: "Pandal, stage and sound" },
      { hi: "श्रद्धालुओं हेतु बैठक एवं पेयजल", en: "Seating and drinking water for devotees" },
      { hi: "कथा मंडली हेतु आवास एवं भोजन", en: "Stay and meals for the katha team" },
    ],
  },
  {
    slug: "shrimad-bhagwat-katha",
    name: { hi: "श्रीमद्भागवत कथा", en: "Shrimad Bhagwat Katha" },
    summary: {
      hi: "सप्ताह भर की कथा जिसमें भगवान श्रीकृष्ण की लीलाएँ और भक्ति का सार।",
      en: "A seven-day katha on the leelas of Bhagwan Shri Krishna and the essence of bhakti.",
    },
    body: [
      {
        hi: "श्रीमद्भागवत महापुराण की कथा सात दिनों में परीक्षित प्रसंग से श्रीकृष्ण जन्म, बाल लीला, रुक्मिणी विवाह और सुदामा चरित्र तक ले जाती है।",
        en: "Over seven days the Bhagwat Mahapuran moves from the Parikshit episode through Krishna's birth, childhood leelas, Rukmini vivah and Sudama charitra.",
      },
    ],
    days: 7,
    schedule: { hi: "प्रतिदिन, समय आयोजकों के साथ तय", en: "Daily, timings agreed with the organisers" },
    arrangements: [
      { hi: "पंडाल, मंच एवं ध्वनि व्यवस्था", en: "Pandal, stage and sound" },
      { hi: "कलश यात्रा की व्यवस्था", en: "Kalash yatra arrangements" },
      { hi: "कथा मंडली हेतु आवास एवं भोजन", en: "Stay and meals for the katha team" },
    ],
  },
  {
    slug: "shiv-mahapuran-katha",
    name: { hi: "श्री शिव महापुराण कथा", en: "Shri Shiv Mahapuran Katha" },
    summary: {
      hi: "भगवान शिव की महिमा, लीलाओं और उपासना पर आधारित कथा।",
      en: "A katha on the glory, leelas and worship of Bhagwan Shiv.",
    },
    body: [
      {
        hi: "शिव महापुराण कथा में शिव-पार्वती विवाह, द्वादश ज्योतिर्लिंग और शिव भक्ति के प्रसंगों का वर्णन होता है।",
        en: "Shiv Mahapuran Katha covers the Shiv-Parvati vivah, the twelve jyotirlingas and stories of Shiv bhakti.",
      },
    ],
    days: 7,
    schedule: { hi: "आयोजक के अनुसार", en: "As agreed with the organiser" },
    arrangements: [
      { hi: "पंडाल, मंच एवं ध्वनि व्यवस्था", en: "Pandal, stage and sound" },
      { hi: "कथा मंडली हेतु आवास एवं भोजन", en: "Stay and meals for the katha team" },
    ],
  },
  {
    slug: "pravachan-satsang",
    name: { hi: "प्रवचन एवं सत्संग", en: "Pravachan and satsang" },
    summary: {
      hi: "एक या दो दिवसीय प्रवचन, भजन संध्या एवं सत्संग।",
      en: "One or two-day pravachan, bhajan sandhya and satsang.",
    },
    body: [
      {
        hi: "विशेष पर्वों, विद्यालयों और सामाजिक संस्थाओं के लिए संक्षिप्त प्रवचन एवं भजन संध्या।",
        en: "Short pravachan and bhajan evenings for festivals, schools and community groups.",
      },
    ],
    days: 1,
    schedule: { hi: "आयोजक के अनुसार", en: "As agreed with the organiser" },
    arrangements: [{ hi: "मंच एवं ध्वनि व्यवस्था", en: "Stage and sound" }],
  },
];

export const states: State[] = [
  { slug: "uttar-pradesh", name: { hi: "उत्तर प्रदेश", en: "Uttar Pradesh" } },
  { slug: "rajasthan", name: { hi: "राजस्थान", en: "Rajasthan" } },
  { slug: "madhya-pradesh", name: { hi: "मध्य प्रदेश", en: "Madhya Pradesh" } },
  { slug: "bihar", name: { hi: "बिहार", en: "Bihar" } },
  { slug: "haryana", name: { hi: "हरियाणा", en: "Haryana" } },
  { slug: "delhi", name: { hi: "दिल्ली", en: "Delhi" } },
  { slug: "jharkhand", name: { hi: "झारखंड", en: "Jharkhand" } },
  { slug: "uttarakhand", name: { hi: "उत्तराखंड", en: "Uttarakhand" } },
  { slug: "chhattisgarh", name: { hi: "छत्तीसगढ़", en: "Chhattisgarh" } },
  { slug: "gujarat", name: { hi: "गुजरात", en: "Gujarat" } },
  { slug: "maharashtra", name: { hi: "महाराष्ट्र", en: "Maharashtra" } },
  { slug: "punjab", name: { hi: "पंजाब", en: "Punjab" } },
  { slug: "west-bengal", name: { hi: "पश्चिम बंगाल", en: "West Bengal" } },
];

/** Fallback calendar when the Studio is unreachable. Real events only; past kathas come from archive.ts. */
export const events: KathaEvent[] = [
  // REAL EVENT, from the organiser's poster (Dec 2026). Not a sample.
  {
    slug: "2026-12-aurangabad-gau-samman-bhagwat-katha",
    katha: "shrimad-bhagwat-katha",
    featured: true,
    title: { hi: "गौ सम्मान श्रीमद्भागवत कथा एवं स्वास्थ्य शिविर", en: "Gau Samman Shrimad Bhagwat Katha and Health Camp" },
    summary: {
      hi: "बाल व्यास मानस जी महाराज के श्रीमुख से सात दिवसीय गौ सम्मान श्रीमद्भागवत कथा, साथ में काले कम्बल वाले बाबा द्वारा प्रतिदिन स्वास्थ्य शिविर।",
      en: "Seven days of Gau Samman Shrimad Bhagwat Katha by Bal Vyas Manas Ji Maharaj, with a health camp every morning by Kale Kambal Wale Baba.",
    },
    state: "bihar",
    city: { hi: "औरंगाबाद", en: "Aurangabad" },
    venue: { hi: "गेट स्कूल खेल मैदान", en: "Gate School Khel Maidan" },
    start: "2026-12-10",
    end: "2026-12-16",
    startTime: "09:00",
    time: { hi: "प्रतिदिन संध्या 3 बजे से कथा", en: "Katha daily from 3 pm" },
    programme: [
      { when: { hi: "10 दिसम्बर", en: "10 December" }, what: { hi: "कलश यात्रा", en: "Kalash Yatra" }, on: "2026-12-10" },
      { when: { hi: "प्रतिदिन प्रातः 9 बजे से", en: "Daily from 9 am" }, what: { hi: "काले कम्बल वाले बाबा द्वारा स्वास्थ्य शिविर", en: "Health camp by Kale Kambal Wale Baba" }, at: "09:00" },
      { when: { hi: "प्रतिदिन संध्या 3 बजे से", en: "Daily from 3 pm" }, what: { hi: "श्रीमद्भागवत कथा", en: "Shrimad Bhagwat Katha" }, at: "15:00" },
    ],
    guests: [{ name: { hi: "काले कम्बल वाले बाबा", en: "Kale Kambal Wale Baba" }, role: { hi: "स्वास्थ्य शिविर", en: "Health camp" } }],
    organiser: { hi: "समस्त गौ भक्त सनातन परिवार, औरंगाबाद (बिहार)", en: "Samast Gau Bhakt Sanatan Parivar, Aurangabad (Bihar)" },
    contact: "916202721229",
    poster: {
      src: aurangabadPoster,
      alt: {
        hi: "गौ सम्मान श्रीमद्भागवत कथा एवं स्वास्थ्य शिविर का पोस्टर: 10 से 16 दिसम्बर 2026, गेट स्कूल खेल मैदान, औरंगाबाद (बिहार), बाल व्यास मानस जी महाराज एवं काले कम्बल वाले बाबा",
        en: "Poster for the Gau Samman Shrimad Bhagwat Katha and Health Camp: 10 to 16 December 2026, Gate School Khel Maidan, Aurangabad (Bihar), with Bal Vyas Manas Ji Maharaj and Kale Kambal Wale Baba",
      },
    },
  },
];

export const seva: Seva[] = [
  {
    slug: "gau-mata-rashtramata-abhiyan",
    group: "gau",
    name: { hi: "गौ माता राष्ट्रमाता अभियान", en: "Gau Mata Rashtramata Abhiyan" },
    summary: {
      hi: "गौ माता को राष्ट्रमाता का संवैधानिक सम्मान दिलाने हेतु जन-जागरण अभियान।",
      en: "A public awareness campaign for Gau Mata to receive constitutional honour as Rashtramata.",
    },
    points: [
      { hi: "कथा मंचों से जन-जागरण", en: "Awareness from every katha stage" },
      { hi: "गौ संरक्षण हेतु समाज को जोड़ना", en: "Bringing society together for cow protection" },
    ],
  },
  {
    slug: "gau-seva",
    group: "gau",
    name: { hi: "गौ सेवा", en: "Gau seva" },
    summary: { hi: "गौशालाओं में चारा, उपचार एवं देखभाल की सेवा।", en: "Fodder, treatment and care at gaushalas." },
    points: [
      { hi: "चारा एवं पानी की व्यवस्था", en: "Fodder and water" },
      { hi: "बीमार एवं घायल गौवंश का उपचार", en: "Treatment for sick and injured cattle" },
    ],
  },
  {
    slug: "gau-samman",
    group: "gau",
    name: { hi: "गौ सम्मान", en: "Gau samman" },
    summary: { hi: "गौ सेवकों और गौशालाओं का सम्मान एवं प्रोत्साहन।", en: "Honouring and encouraging gau sevaks and gaushalas." },
    points: [{ hi: "गौ सेवकों एवं गौशालाओं का सम्मान", en: "Recognition for gau sevaks and gaushalas" }],
  },
  {
    slug: "manav-seva",
    group: "seva",
    name: { hi: "मानव सेवा", en: "Manav seva" },
    summary: { hi: "भंडारा, वस्त्र वितरण एवं ज़रूरतमंदों की सहायता।", en: "Bhandara, clothing drives and help for people in need." },
    points: [
      { hi: "कथा स्थलों पर भंडारा", en: "Bhandara at katha venues" },
    ],
  },
  {
    slug: "shiksha-sanskar",
    group: "seva",
    name: { hi: "शिक्षा, संस्कार एवं संस्कृति", en: "Education, sanskar and culture" },
    summary: { hi: "बच्चों और युवाओं के लिए संस्कार शिविर एवं गीता पाठ।", en: "Sanskar camps and Gita study for children and youth." },
    points: [
      { hi: "बाल संस्कार शिविर", en: "Bal sanskar camps" },
      { hi: "युवा सत्संग", en: "Youth satsang" },
    ],
  },
  {
    slug: "dharma-prachar",
    group: "seva",
    name: { hi: "सनातन धर्म प्रचार", en: "Sanatan Dharma prachar" },
    summary: { hi: "कथा, सत्संग और डिजिटल माध्यमों से धर्म प्रचार।", en: "Sharing dharma through katha, satsang and digital media." },
    points: [{ hi: "YouTube एवं सोशल मीडिया पर नियमित प्रवचन", en: "Regular pravachan on YouTube and social media" }],
  },
];

/** Add YouTube video IDs from the channel. Empty IDs render a placeholder card. */
