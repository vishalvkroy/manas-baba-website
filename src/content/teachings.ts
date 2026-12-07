import type { L10n } from "@/i18n/config";
import type { Scripture } from "./types";

export const scriptures: Record<Scripture, L10n> = {
  bhagwat: { hi: "श्रीमद्भागवत", en: "Shrimad Bhagwat" },
  manas: { hi: "श्रीरामचरितमानस", en: "Ramcharitmanas" },
  gita: { hi: "श्रीमद्भगवद्गीता", en: "Bhagavad Gita" },
  shiv: { hi: "शिव महापुराण", en: "Shiv Mahapuran" },
  life: { hi: "जीवन एवं संस्कार", en: "Life and values" },
};

export const teachCopy = {
  hi: {
    title: "आध्यात्मिक शिक्षाएँ", intro: "शास्त्रों के प्रसंग और उनके अर्थ, महाराज जी के प्रवचनों से, सरल भाषा में।",
    search: "शिक्षाएँ खोजें…", all: "सभी", none: "कुछ नहीं मिला। दूसरा शब्द आज़माएँ।", results: "{n} परिणाम",
    soon: "शिक्षाएँ शीघ्र प्रकाशित होंगी। तब तक कथाओं के विषय देखें:", read: "पढ़ें", video: "इस प्रवचन का वीडियो", more: "और शिक्षाएँ",
  },
  en: {
    title: "Spiritual teachings", intro: "Passages from the scriptures and their meaning, from Maharaj ji's discourses, in simple words.",
    search: "Search teachings…", all: "All", none: "Nothing found. Try another word.", results: "{n} results",
    soon: "Teachings will be published here soon. Meanwhile, explore the kathas:", read: "Read", video: "Video of this pravachan", more: "More teachings",
  },
} as const;
