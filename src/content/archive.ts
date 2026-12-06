import type { L10n } from "@/i18n/config";

/**
 * Past kathas, read from the live streams on the official YouTube channel (@balvyasmanasji, snapshot
 * seo/evidence/2026-12-06-youtube-channel-flat.json). Order is the channel's: newest first. Dates are not public
 * in that snapshot, so none are claimed here; add `year` (or move a katha into the Studio as a full event) once
 * the office confirms it. Streams whose place could not be read (e.g. "Kamharia", "Kotdeh Naugarh") are left out.
 */
export type PastKatha = {
  slug: string;
  katha: "shrimad-bhagwat-katha" | "shri-ram-katha" | "devi-bhagwat";
  state: string;
  district?: { slug: string; name: L10n };
  place: L10n;
  year?: number;
  /** YouTube ids in day order (day 1 first). */
  videos: string[];
};

export const kathaNames: Record<PastKatha["katha"], L10n> = {
  "shrimad-bhagwat-katha": { hi: "श्रीमद् भागवत कथा", en: "Shrimad Bhagwat Katha" },
  "shri-ram-katha": { hi: "श्रीराम कथा", en: "Shri Ram Katha" },
  "devi-bhagwat": { hi: "श्रीमद् देवी भागवत कथा", en: "Shrimad Devi Bhagwat Katha" },
};

export const archive: PastKatha[] = [
  { slug: "sohna-gurugram-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "haryana", district: { slug: "gurugram", name: { hi: "गुरुग्राम", en: "Gurugram" } }, place: { hi: "सोहना", en: "Sohna" }, videos: ["CEB5s31EMMI", "xVPnatPmS5Y"] },
  { slug: "mukkha-sonbhadra-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "uttar-pradesh", district: { slug: "sonbhadra", name: { hi: "सोनभद्र", en: "Sonbhadra" } }, place: { hi: "कड़िया ताल, ग्राम सभा मुक्खा", en: "Kadiya Tal, Mukkha" }, videos: ["RA4hHyuQTiM", "2JCJKyLPyWQ", "fohVkEf6wDM", "7eiwgDtCwbQ", "30kPuwtOvXA", "RpWeWiRaLYg", "3t4WkZn9sn0", "l5BCk17TFhg"] },
  { slug: "obra-sonbhadra-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "uttar-pradesh", district: { slug: "sonbhadra", name: { hi: "सोनभद्र", en: "Sonbhadra" } }, place: { hi: "मानस भवन, राम मंदिर, ओबरा", en: "Manas Bhawan, Ram Mandir, Obra" }, videos: ["KLT-Zpkp8Hw", "K_5NJ6M_B-g", "BsuZhEK15QU", "lo3ApaEHkFo", "nXgO12ayyGk", "84vF6FTSLEw", "zSGfstYN8BY"] },
  { slug: "duddhi-sonbhadra-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "uttar-pradesh", district: { slug: "sonbhadra", name: { hi: "सोनभद्र", en: "Sonbhadra" } }, place: { hi: "दुद्धी", en: "Duddhi" }, videos: ["Fw62DltHK_E", "jIEnwW09APA", "i8WZ4e1RGJ0", "nzFclEJuKeY", "517v8D58fa8", "i0u9ILDwK6U", "OQyaB45L1b0"] },
  { slug: "baingani-jehanabad-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "bihar", district: { slug: "jehanabad", name: { hi: "जहानाबाद", en: "Jehanabad" } }, place: { hi: "ग्राम बैंगनी, हुलासगंज", en: "Baingani, Hulasganj" }, videos: ["mxTrOKo-ML0", "pasRtnBO0k8", "9mcatOH9M6s", "a_tHzC6zgtM", "pmQkPv1Dndg", "7botiifAkTw"] },
  { slug: "rahim-bigha-gaya-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "bihar", district: { slug: "gaya", name: { hi: "गया", en: "Gaya" } }, place: { hi: "रहीम बिगहा, चाकंद", en: "Rahim Bigha, Chakand" }, videos: ["h9nGM4Q-wnE", "CiXN15PF65U", "ADHVlumeL7E", "49G8Y-Lf6ug", "6RrUeYubpUI", "w2FX-_l-8Kw", "zYVaKa5y62Q"] },
  { slug: "amroli-singrauli-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "madhya-pradesh", district: { slug: "singrauli", name: { hi: "सिंगरौली", en: "Singrauli" } }, place: { hi: "अमरोली बस्ती", en: "Amroli Basti" }, videos: ["6UMcr89u6T0", "szF0Oj13Fwk", "elM39__OB0I", "qy_Qz4pxh2Q", "_pOPP7q-Q-E", "Or7i92kZHb4", "IRz2tVwG3hQ"] },
  { slug: "nathdwara-ram-katha", katha: "shri-ram-katha", state: "rajasthan", district: { slug: "rajsamand", name: { hi: "राजसमंद", en: "Rajsamand" } }, place: { hi: "श्री अरचे-परचे हनुमान जी मंदिर, बामनिया, नाथद्वारा", en: "Arche-Parche Hanuman Mandir, Bamaniya, Nathdwara" }, videos: ["9bB1hmQuPWM", "YYpyNwHn8WE", "1Hf_CeSi2-Q", "motm8mWRPmU", "mqyuGsN4WyE", "T16NtkKYKFY", "TFzAJA3SYOA", "tdd3LX0zSDs", "m952iMAHP14"] },
  { slug: "patna-ram-katha", katha: "shri-ram-katha", state: "bihar", district: { slug: "patna", name: { hi: "पटना", en: "Patna" } }, place: { hi: "पटना", en: "Patna" }, videos: ["6bdN2NZJWrg", "wuTYJl_CoK8", "nW-r66Y2ZE8", "2O478jePuhY", "1jtOwjWUEUE", "7UoRlDNZIm0", "bwJffHcoAhA", "R211bljomX0", "hv3W3yoVvE8"] },
  { slug: "bhatgawan-bhadohi-ram-katha", katha: "shri-ram-katha", state: "uttar-pradesh", district: { slug: "bhadohi", name: { hi: "भदोही", en: "Bhadohi" } }, place: { hi: "ग्राम भटगवां", en: "Bhatgawan" }, videos: ["C6bQz_KEyiY", "29AmEpB-aI0", "OCRmf6Oi16g", "RhVtqNal2jc", "orDSP8d5aXk", "tqHuad8sqnM", "j8gjxCHe-_s"] },
  { slug: "maner-patna-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "bihar", district: { slug: "patna", name: { hi: "पटना", en: "Patna" } }, place: { hi: "सिकंदरपुर देवी स्थान, मनेर", en: "Sikandarpur Devi Sthan, Maner" }, videos: ["UQ94P_ukuOs", "nURa-e30ldE", "3GSaGN8Gdnw", "tx0wuHSP01M", "PXIvw9W6uX8", "1I39eMPyg3U", "b4tbjri_EDE", "RyA4DgS2wsI"] },
  { slug: "budhua-aurangabad-devi-bhagwat", katha: "devi-bhagwat", state: "bihar", district: { slug: "aurangabad", name: { hi: "औरंगाबाद", en: "Aurangabad" } }, place: { hi: "बुधुआ", en: "Budhua" }, videos: ["LnH4mlHTqTQ", "e1-TqOf5Nok", "DAdJ_-HOfoE", "kUt1GXV4uPc", "84vVIRQpPBc", "PU6ejo_s9TY", "POcD34xqhqY", "JW7xhjAKXVY", "5EnHU1jaIWY"] },
  { slug: "vindhyachal-mirzapur-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "uttar-pradesh", district: { slug: "mirzapur", name: { hi: "मिर्ज़ापुर", en: "Mirzapur" } }, place: { hi: "विंध्याचल", en: "Vindhyachal" }, videos: ["NzxouZ9uLT4", "s2hZwfTgEeM", "haqgxVp1KQc", "i8DIh__U8eU", "u9XvYnt_pY0", "q0xhxP2iPZU", "P7wj0Ghcl3Q"] },
  { slug: "karkhiya-rustam-sarai-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "uttar-pradesh", place: { hi: "करखिया, रुस्तम सराय", en: "Karkhiya, Rustam Sarai" }, videos: ["BLE6fTXcTDo", "4KXAnzJkaYY", "6HdqXACOogI", "rHXg_MHCJRE", "3pRmeDZimyQ", "R3_qFWYRmWs", "EcygV9N7pwI"] },
  { slug: "janakpuri-delhi-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "delhi", district: { slug: "new-delhi", name: { hi: "नई दिल्ली", en: "New Delhi" } }, place: { hi: "चाणक्य पैलेस, C1 जनकपुरी", en: "Chanakya Palace, C1 Janakpuri" }, videos: ["6mJJW1vz3RM", "uLFXhArcRzg", "r3cF6nv_NKM", "hLzJ_XsloA4", "SB_fzFc8K28", "5Vl1rcvIS84", "Yg1jziiBXJM"] },
  { slug: "duddhi-nagar-sonbhadra-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "uttar-pradesh", district: { slug: "sonbhadra", name: { hi: "सोनभद्र", en: "Sonbhadra" } }, place: { hi: "दुद्धी नगर", en: "Duddhi town" }, videos: ["SrqzEIqkcQw", "NhzBrlOmQwU", "KG96iimn0vg", "A2DAjvbkRME", "QJ3lw46GkTY", "RbZa5L7LvcQ", "BsV-cbYDqzM"] },
  { slug: "kachnar-siwan-ram-katha", katha: "shri-ram-katha", state: "bihar", district: { slug: "siwan", name: { hi: "सीवान", en: "Siwan" } }, place: { hi: "कचनार (छठ पूजन महोत्सव)", en: "Kachnar (Chhath festival)" }, videos: ["8VWf5u8F1hY", "j7oIuqhL6Qg", "5G5b3gKREmw", "ts97OCKt3QM", "M3K2FJPWuf0"] },
  { slug: "revati-gopalganj-ram-katha", katha: "shri-ram-katha", state: "bihar", district: { slug: "gopalganj", name: { hi: "गोपालगंज", en: "Gopalganj" } }, place: { hi: "रेवती हकाम", en: "Revati Hakam" }, videos: ["IGbttwZ4hDU", "aR0DYv7tIoo", "FXYKG9pwrKM"] },
  { slug: "tapkeshwar-dehradun-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "uttarakhand", district: { slug: "dehradun", name: { hi: "देहरादून", en: "Dehradun" } }, place: { hi: "श्री टपकेश्वर महादेव मंदिर", en: "Shri Tapkeshwar Mahadev Mandir" }, videos: ["PJu2oPrtvlM", "Bm4PCnUZiy4", "eZXl-mHUKu8", "Fj2x_fHr4hQ", "-0cEeEy5Tl0", "QcJSnFFQL98", "mFOLQAgjpmU"] },
  { slug: "bedauli-patna-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "bihar", district: { slug: "patna", name: { hi: "पटना", en: "Patna" } }, place: { hi: "बेदौली", en: "Bedauli" }, videos: ["NLn-7D01U10", "uwvKt1dchJA", "aH5nXirESlg", "l9Z3072BdLU", "8aCgssmEfMg", "7iZSZZfBggw", "5bF5CbnUhsc"] },
  { slug: "niranjanpur-aurangabad-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "bihar", district: { slug: "aurangabad", name: { hi: "औरंगाबाद", en: "Aurangabad" } }, place: { hi: "निरंजनपुर", en: "Niranjanpur" }, videos: ["5I_R41ComC0", "nhTgV1-Boew", "w2ItxbKBwiQ", "RWnkeaqmgi0", "zXopNwfiRAM", "S-_lhkbfNBY", "e_y21ndr5D8"] },
  { slug: "karkosa-singrauli-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "madhya-pradesh", district: { slug: "singrauli", name: { hi: "सिंगरौली", en: "Singrauli" } }, place: { hi: "करकोसा", en: "Karkosa" }, videos: ["4NRMczgRKDg", "1WvuLAT2LEM", "8J2w-gBQOSg", "oW9LW0_a6p4", "8qs85AcNkqQ", "wkDFBg09eC4", "lL07_GRuSwM"] },
  { slug: "vindhyachal-dham-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "uttar-pradesh", district: { slug: "mirzapur", name: { hi: "मिर्ज़ापुर", en: "Mirzapur" } }, place: { hi: "विंध्याचल धाम", en: "Vindhyachal Dham" }, videos: ["8hZ6f2GJkfY", "c1HAVXWNnfU", "yT_kP96Gjhg", "Gq0DsAuCPJc", "WeRj5XMOnsw", "pVQMpUngM9c", "dRyuEqsaaBg"] },
  { slug: "aurangabad-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "bihar", district: { slug: "aurangabad", name: { hi: "औरंगाबाद", en: "Aurangabad" } }, place: { hi: "औरंगाबाद", en: "Aurangabad" }, videos: ["NJ8nV7ubokk", "H6inB27DX6A", "hEgQFoqH9yw", "ZV7ed6JYzes", "NIxHw3gzqg4", "jIIvM06FxFE", "T8ZMQuZqNao"] },
  { slug: "patna-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "bihar", district: { slug: "patna", name: { hi: "पटना", en: "Patna" } }, place: { hi: "पटना", en: "Patna" }, videos: ["72FvSdS6BYU", "bM2GrvDCkrs", "7LUbbnoNQqc", "ISVSoPPTTAA", "dx3J6fWHMm4"] },
  { slug: "jabalpur-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "madhya-pradesh", district: { slug: "jabalpur", name: { hi: "जबलपुर", en: "Jabalpur" } }, place: { hi: "जबलपुर", en: "Jabalpur" }, videos: ["Lvm2Pz-8JIc", "UjzeMwOumM4", "62bYbrbhCxM", "hBHAtSqIZhw", "ZGJXWye6QeM", "u7MUdmp8dYI", "AKN85l86hbs", "7AEvn4zAB0M", "_RANQHZJjVg", "Z-HQRvQDNK4", "ElQ1sYQmW-A", "HkdCDEv7uLE", "icBlQUdKbLY"] },
  { slug: "mahakal-ujjain-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "madhya-pradesh", district: { slug: "ujjain", name: { hi: "उज्जैन", en: "Ujjain" } }, place: { hi: "महाकाल परिसर", en: "Mahakal Parisar" }, videos: ["Q1pumgMa_7A", "s_Xd3hfV80I", "-QoUPcZgYM0", "PtX7YrewLnA", "y3pNMCi9-0E", "NfnKf8PHwvs", "x149vH-rI0s"] },
  { slug: "jehanabad-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "bihar", district: { slug: "jehanabad", name: { hi: "जहानाबाद", en: "Jehanabad" } }, place: { hi: "जहानाबाद", en: "Jehanabad" }, videos: ["popXUUiAei8", "MI9LFXvqHfo", "APfbH4mkKnI", "RYddoga556Q", "8I0R-P3Ju1o", "W5vdUvVK3Pw", "zFqQ-7hOScc", "ZSgb3YzeG3Q", "PDBR60qGvPw"] },
  { slug: "hanuman-mandir-patna-ram-katha", katha: "shri-ram-katha", state: "bihar", district: { slug: "patna", name: { hi: "पटना", en: "Patna" } }, place: { hi: "जय माता दी हनुमान मंदिर", en: "Jai Mata Di Hanuman Mandir" }, videos: ["vZiRmRai8w8", "5ZITbVO0hrE", "9F8PuT1Cthc", "q_dYNadcaO0", "2wHUX7Yx2EM", "fJLNfJ5hGfs", "6yww855YbDo", "83pPlnWWDWA", "O_Fh8AWRT-U"] },
  { slug: "vrindavan-kumbh-baithak-2021-bhagwat-katha", katha: "shrimad-bhagwat-katha", state: "uttar-pradesh", district: { slug: "mathura", name: { hi: "मथुरा", en: "Mathura" } }, place: { hi: "कुंभ बैठक, वृंदावन", en: "Kumbh Baithak, Vrindavan" }, year: 2021, videos: ["nl0_Q0k7sUY", "gALRbi72RFM"] },
];
