import type { Locale } from "@/i18n/config";

/**
 * Titles and descriptions for the main pages, written from the keyword research (seo/03-*):
 * full name first (avoids the "मानस जी महाराज" collision), Hinglish terms where people use them.
 */
type Meta = { title?: string; description: string };
export const meta: Record<"home" | "about" | "katha" | "events" | "media" | "contact", Record<Locale, Meta>> = {
  home: {
    hi: { description: "बाल व्यास मानस जी महाराज की आधिकारिक वेबसाइट: संगीतमय श्रीमद् भागवत कथा एवं श्रीराम कथा, आगामी कथा कार्यक्रम, लाइव कथा, वीडियो और कथा आयोजन हेतु संपर्क।" },
    en: { description: "Official website of Bal Vyas Manas Ji Maharaj: musical Shrimad Bhagwat Katha and Shri Ram Katha, upcoming katha schedule, live katha, videos and booking enquiries." },
  },
  about: {
    hi: { title: "परिचय एवं जीवन यात्रा", description: "बाल व्यास मानस जी महाराज का जीवन परिचय: गुरुकुल शिक्षा, 2009 में बाल व्यास की उपाधि, भारत गाथा, सम्मान, विदेश कथा यात्राएँ और उद्देश्य।" },
    en: { title: "About and biography", description: "Biography of Bal Vyas Manas Ji Maharaj: gurukul education, the Bal Vyas title in 2009, Bharat Gatha, honours, kathas abroad and his mission." },
  },
  katha: {
    hi: { title: "श्रीमद् भागवत कथा, श्रीराम कथा एवं शिव महापुराण कथा", description: "बाल व्यास मानस जी महाराज द्वारा श्रीमद् भागवत कथा, श्रीराम कथा, शिव महापुराण कथा और सत्संग: कथा कितने दिन की होती है, क्रम और आयोजन की जानकारी।" },
    en: { title: "Bhagwat Katha, Ram Katha and Shiv Mahapuran Katha", description: "Shrimad Bhagwat Katha, Shri Ram Katha, Shiv Mahapuran Katha and satsang by Bal Vyas Manas Ji Maharaj: duration, order and how to host one." },
  },
  events: {
    hi: { title: "कथा कार्यक्रम 2026–27: आगामी एवं पिछली कथाएँ", description: "बाल व्यास मानस जी महाराज के आगामी कथा कार्यक्रम, तिथि, स्थान और लाइव प्रसारण। बिहार, उत्तर प्रदेश, मध्य प्रदेश सहित राज्यवार कथाएँ देखें।" },
    en: { title: "Katha schedule 2026–27: upcoming and past kathas", description: "Upcoming katha dates, venues and live streams of Bal Vyas Manas Ji Maharaj, with past kathas by state: Bihar, Uttar Pradesh, Madhya Pradesh and more." },
  },
  media: {
    hi: { title: "कथा वीडियो, भजन एवं फ़ोटो", description: "बाल व्यास मानस जी महाराज की कथा के वीडियो, लाइव कथा की रिकॉर्डिंग, भजन, प्रवचन और फ़ोटो। विषय और कथा के अनुसार खोजें।" },
    en: { title: "Katha videos, bhajans and photos", description: "Katha videos, live stream recordings, bhajans, pravachan and photos of Bal Vyas Manas Ji Maharaj. Search by topic or katha." },
  },
  contact: {
    hi: { title: "संपर्क: कार्यालय फ़ोन एवं WhatsApp", description: "बाल व्यास मानस जी महाराज के कार्यालय से संपर्क करें: फ़ोन, WhatsApp और कथा आयोजन हेतु अनुरोध फ़ॉर्म।" },
    en: { title: "Contact: office phone and WhatsApp", description: "Contact the office of Bal Vyas Manas Ji Maharaj: phone, WhatsApp and the katha enquiry form." },
  },
};
