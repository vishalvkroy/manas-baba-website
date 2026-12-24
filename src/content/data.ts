/**
 * Built-in content: the katha catalogue, seva and profile, plus the fallback calendar used when
 * the Studio is unreachable. The biography comes from the office's parichay; never add claims beyond it.
 */
import type { Katha, KathaEvent, Profile, Seva, State } from "./types";
import aurangabadPoster from "@/assets/events/gau-samman-bhagwat-katha-aurangabad-2026.jpg";

/** Titles conferred on him, as he lists them himself (Dec 2026). */
export const titles = [
  { hi: "बाल व्यास", en: "Bal Vyas" },
  { hi: "धर्म रक्षक", en: "Dharma Rakshak" },
  { hi: "यूथ गुरु जी", en: "Youth Guru Ji" },
  { hi: "सिंगरौली रत्न", en: "Singrauli Ratna" },
  { hi: "व्रज रत्न", en: "Vraj Ratna" },
  { hi: "यूथ आइकन", en: "Youth Icon" },
  { hi: "मानस मर्मज्ञ", en: "Manas Marmagya" },
  { hi: "भागवत रसिक", en: "Bhagwat Rasik" },
  { hi: "भागवत भ्रमर", en: "Bhagwat Bhramar" },
];

/** How people write his name in search, Hindi and Roman, including the spellings Google maps to it. */
export const nameVariants = ["मानस जी महाराज", "बालव्यास मानस जी महाराज", "मानस महाराज", "Manas Ji Maharaj", "Bal Vyas Manas Ji", "Balvyas Manas Ji Maharaj", "Manasji Maharaj", "Manas Maharaj", "Manas Tiwari"];

export const profile: Profile = {
  name: { hi: "बाल व्यास मानस जी महाराज", en: "Bal Vyas Manas Ji Maharaj" },
  shortBio: {
    hi: "गुरुकुल परम्परा में शिक्षित कथावाचक, जो 2009 से श्रीमद्भागवत कथा, श्रीराम कथा और गीता प्रवचन के माध्यम से देश-विदेश में भक्ति, संस्कार और राष्ट्रप्रेम का संदेश पहुँचा रहे हैं।",
    en: "A katha vyas trained in the gurukul tradition who, since 2009, has carried devotion, sanskar and love of country across India and abroad through Shrimad Bhagwat Katha, Shri Ram Katha and Gita pravachan.",
  },

  // From the parichay vishal recorded with Maharaj ji (Dec 12, 2026). Names the recording left unclear
  // (birthplace village, gurus' names, father's name) stay out until the office confirms them.
  bio: [
    {
      title: { hi: "प्रारंभिक जीवन", en: "Early life" },
      paras: [{
        hi: "बाल व्यास मानस तिवारी का जन्म मध्यप्रदेश के एक छोटे से गाँव में एक साधारण ब्राह्मण परिवार में हुआ। दिखावे और सांसारिक सुख-सुविधाओं से दूर, सादगी भरे इस परिवार में पढ़ने और सीखने की ललक उन्हें बचपन से ही मिली। बड़े भाई और तीन बड़ी बहनों की शिक्षा तथा पिताजी के प्रति समाज के सम्मान ने उनके मन में भी कुछ बड़ा करने की प्रेरणा जगाई।",
        en: "Bal Vyas Manas Tiwari was born into a humble Brahmin family in a small village in Madhya Pradesh. Far from show and worldly comfort, the family gave him a hunger to read and learn from childhood. His elder brother's and three elder sisters' education, and the respect the community held for his father, inspired him to aim high too.",
      }],
    },
    {
      title: { hi: "गुरुकुल शिक्षा", en: "Gurukul education" },
      paras: [
        {
          hi: "तीसरी कक्षा उत्तीर्ण करने के बाद, बहुत छोटी आयु में ही वे दिल्ली आए और कठिनाई से गुरुकुल में प्रवेश पाया। वहाँ से उन्होंने सीधे प्रथमा (कक्षा छह के समकक्ष) की पढ़ाई आरंभ की। व्याकरण पढ़ने की इच्छा उन्हें हरिद्वार ले गई, जहाँ उन्होंने पातंजल योग, वेदांत और धर्मसूत्रों का अध्ययन किया। इसी दौरान उन्हें सम्पूर्ण श्रीमद्भगवद्गीता कंठस्थ हो गई, पाणिनि की अष्टाध्यायी याद हो गई और सिद्धांत कौमुदी सूत्र-वृत्ति सहित पंच संधि से अजन्त पुल्लिंग तक कंठस्थ हो गई। कर्मकांड का भी अच्छा ज्ञान प्राप्त हुआ।",
          en: "After passing class three, still very young, he came to Delhi and with difficulty won a place in a gurukul, starting straight at Prathama (equal to class six). The wish to study grammar took him to Haridwar, where he studied Patanjal Yoga, Vedanta and the Dharmasutras. There he learned the entire Shrimad Bhagavad Gita by heart, memorised Panini's Ashtadhyayi, and the Siddhanta Kaumudi with sutra and commentary from Panch Sandhi to Ajanta Pulling. He also gained a sound knowledge of karmakand.",
        },
        {
          hi: "इसके बाद अपने गुरुजी के सान्निध्य में उन्होंने परम्परागत रूप से श्री पुराण, वाल्मीकि रामायण, श्रीरामचरितमानस और अंततः श्रीमद्भागवत महापुराण का अध्ययन किया। उनके गुरुजी अत्यंत विद्वान और कुशल वक्ता थे, जो बिना संगीत के कथा कहते थे और सोशल मीडिया, टीवी व प्रचार से सदा दूर रहे। गुरुजी ने ही उन्हें गीता प्रवचन के लिए प्रेरित किया और उसकी विधियाँ सिखाईं।",
          en: "Next, under his Guru ji, he studied in the traditional way the Puranas, the Valmiki Ramayana, the Shri Ramcharitmanas and finally the Shrimad Bhagwat Mahapuran. His Guru ji was a deeply learned, gifted speaker who told katha without music and always stayed away from social media, television and publicity. It was Guru ji who inspired him to give Gita pravachan and taught him how.",
        },
        {
          hi: "तत्पश्चात वाराणसी के अन्नपूर्णा ऋषिकुल गुरुकुल में तीन वर्ष रहकर उन्होंने व्याकरण तथा राम कथा, भागवत कथा और शिव महापुराण का गुरु-परम्परा से अध्ययन किया। बाद में स्वतंत्र रूप से गुरुजनों को खोज-खोजकर ज्योतिष, सामुद्रिक शास्त्र और वेद का अध्ययन किया। वे मानते हैं कि गुरुकुलों में मिली शिक्षा ही उनके जीवन की सबसे बड़ी पढ़ाई है।",
          en: "He then spent three years at the Annapurna Rishikul Gurukul in Varanasi, studying grammar and, in the guru tradition, Ram Katha, Bhagwat Katha and the Shiv Mahapuran. Later he sought out teachers on his own to study jyotish, samudrik shastra and the Vedas. He holds that what the gurukuls gave him is the greatest learning of his life.",
        },
      ],
    },
    {
      title: { hi: "संघर्ष और पहली कथा", en: "Struggle and the first katha" },
      year: "2009",
      paras: [
        {
          hi: "परिवार से कोई आर्थिक सहारा नहीं था। वाराणसी में शिवपुर से साइकिल चलाकर वे दुर्गा पाठ करने जाते थे, जिसके लिए महीने में 500 रुपये मिलते थे, जबकि कमरे का किराया ही 1200 रुपये था। गीता प्रवचन और कथाओं के ज्ञान के कारण बीच-बीच में मिलने वाली कथाओं से ही गुज़ारा चलता था।",
          en: "There was no money from home. In Varanasi he cycled from Shivpur to recite the Durga Path for 500 rupees a month, while his room alone cost 1,200. The occasional katha, which came his way through his Gita pravachan and knowledge of the scriptures, kept him going.",
        },
        {
          hi: "सन 2009 में उन्होंने डेहरी-ऑन-सोन में जगद्गुरु वेदांत मार्तण्ड जी को वाल्मीकि रामायण की राम कथा सुनाई। चंदौली के एक गाँव में वे पहली बार साइकिल से भागवत कथा कहने गए। पूर्वांचल की परम्परा में ऐसी कथा में लगभग आठ वक्ता होते हैं; वहाँ पहली बार भागवत वक्ता के रूप में उनकी कथा की सबने एकमत से प्रशंसा की। इसे वे अपने जीवन की पहली उपलब्धि मानते हैं।",
          en: "In 2009, at Dehri-on-Sone, he recited the Ram Katha of the Valmiki Ramayana before Jagadguru Vedant Martand ji. He first cycled to a village in Chandauli to tell the Bhagwat Katha. In the Purvanchal tradition such a katha has about eight speakers; there, as a Bhagwat speaker for the first time, everyone praised his katha with one voice. He counts this as the first achievement of his life.",
        },
      ],
    },
    {
      title: { hi: "आधुनिक शिक्षा", en: "Modern education" },
      paras: [{
        hi: "शास्त्री और आचार्य की उपाधियाँ प्राप्त करने के बाद उन्होंने अंग्रेज़ी में स्नातकोत्तर किया और फिर जेएनयू से हिंदी दर्शन में अध्ययन किया। वर्तमान में वे नेट और पीएचडी की तैयारी कर रहे हैं। धार्मिक कार्यों के साथ-साथ शिक्षा को भी वे उतना ही महत्त्व देते हैं।",
        en: "After earning the Shastri and Acharya degrees, he took a postgraduate degree in English and went on to study Hindi philosophy at JNU. He is now preparing for NET and a PhD, and gives his education the same weight as his religious work.",
      }],
    },
    {
      title: { hi: "भारत गाथा", en: "Bharat Gatha" },
      year: "2019–2023",
      paras: [{
        hi: "जिस प्रकार भागवत कथा, कृष्ण कथा और शिव महापुराण की कथा होती है, उसी प्रकार उन्होंने देश के स्वतंत्रता सेनानियों के लिए “भारत गाथा” का आयोजन किया। चंद्रशेखर आज़ाद, भगत सिंह, सुखदेव, राजगुरु और रामप्रसाद बिस्मिल जैसे वीरों की गाथा उन्होंने जगह-जगह जाकर, भारत की सीमाओं पर सैनिकों को सुनाई। श्रीनगर के लाल चौक पर लगभग एक हज़ार लोगों के बीच उन्होंने तिरंगा फहराकर प्रवचन किया और “वंदे मातरम्” सहित देशभक्ति गीत गाए।",
        en: "Just as there is a Bhagwat Katha, a Krishna Katha and a Shiv Mahapuran Katha, he created the “Bharat Gatha” for India's freedom fighters. He told the stories of heroes such as Chandrashekhar Azad, Bhagat Singh, Sukhdev, Rajguru and Ramprasad Bismil from place to place, and to soldiers at India's borders. At Lal Chowk in Srinagar, before a crowd of about a thousand, he raised the Tricolour, gave a pravachan and sang patriotic songs including “Vande Mataram”.",
      }],
    },
    {
      title: { hi: "विदेश यात्राएँ", en: "Abroad" },
      paras: [{
        hi: "कथा और प्रवचन के लिए वे नीदरलैंड, इंडोनेशिया, मॉरीशस, सूरीनाम, वियतनाम और लंदन सहित कई देशों की यात्रा कर चुके हैं।",
        en: "His katha and pravachan have taken him to many countries, including the Netherlands, Indonesia, Mauritius, Suriname, Vietnam and the UK (London).",
      }],
    },
  ],
  honours: [
    { hi: "बाल व्यास की उपाधि (2009), गीता प्रवचन के लिए: ब्रज क्षेत्र के विद्वानों की सभा ने खड़े होकर माला पहनाई और घोषणा की, “यह मानस तिवारी नहीं, बाल व्यास मानस हैं।”", en: "The title Bal Vyas (2009) for Gita pravachan: an assembly of Braj scholars rose, garlanded him and declared, “This is not Manas Tiwari, this is Bal Vyas Manas.”" },
    { hi: "अनेक संत सभाओं द्वारा धर्म रक्षक की उपाधि।", en: "The title Dharma Rakshak from many assemblies of saints." },
    { hi: "पूज्य मोरारी बापू और पूज्य रमेशभाई ओझा के मंचों पर उद्बोधन।", en: "Addresses from the stages of Pujya Morari Bapu and Pujya Rameshbhai Oza." },
    { hi: "वृंदावन में अनाथाश्रम का संचालन (2016–2020), नवजात शिशुओं की देखभाल सहित; इस सेवा के लिए राष्ट्रपति जी ने आमंत्रित कर व्यक्तिगत रूप से सम्मानित किया।", en: "Ran an orphanage in Vrindavan (2016–2020), including care for newborns; for this service the President of India invited and personally honoured him." },
    { hi: "देश के प्रमुख टीवी चैनलों पर कार्यक्रम और साक्षात्कार।", en: "Programmes and interviews on India's leading TV channels." },
  ],
  aim: {
    hi: "उनका लक्ष्य है कि भारत में संस्कृति, सभ्यता और राष्ट्रप्रेम की भावना प्रत्येक व्यक्ति के हृदय में सदा बनी रहे। भारत अपनी सांस्कृतिक और गौरवशाली परम्परा के लिए जाना जाता है, और वे मानते हैं कि इस गौरव की रक्षा करना हर भारतीय का कर्तव्य है।",
    en: "His aim is that love of culture, civilisation and country lives on in every Indian heart. India is known for its rich cultural heritage, and he believes protecting that pride is every Indian's duty.",
  },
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
