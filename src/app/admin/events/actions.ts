"use server";

import { redirect } from "next/navigation";
import { kathas, states } from "@/content/data";
import { requireAdmin } from "@/lib/admin";
import { cleanId, cmsConfigured, cmsImage, cmsMutate, cmsQuery } from "@/lib/cms";
import { publishSite } from "@/lib/publish";
import { adminT } from "../lang";

export type FormState = { error?: string } | null;

const s = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
const DATE = /^\d{4}-\d{2}-\d{2}$/, TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

/** "15:00" → "प्रतिदिन दोपहर 3 बजे से कथा" / "Katha daily from 3 pm". */
function timeLines(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const h12 = h % 12 || 12, mm = m ? `:${String(m).padStart(2, "0")}` : "";
  const part = h < 12 ? "प्रातः" : h < 16 ? "दोपहर" : h < 19 ? "संध्या" : "रात्रि";
  return { hi: `प्रतिदिन ${part} ${h12}${mm} बजे से कथा`, en: `Katha daily from ${h12}${mm} ${h < 12 ? "am" : "pm"}` };
}

const slugify = (v: string) => v.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);

/* Rough Devanagari → Latin for web addresses ("गया" → "gaya"), used when no English city is given. */
const C: Record<string, string> = { क: "k", ख: "kh", ग: "g", घ: "gh", ङ: "n", च: "ch", छ: "chh", ज: "j", झ: "jh", ञ: "n", ट: "t", ठ: "th", ड: "d", ढ: "dh", ण: "n", त: "t", थ: "th", द: "d", ध: "dh", न: "n", प: "p", फ: "ph", ब: "b", भ: "bh", म: "m", य: "y", र: "r", ल: "l", व: "v", श: "sh", ष: "sh", स: "s", ह: "h", "क़": "q", "ख़": "kh", "ग़": "g", "ज़": "z", "ड़": "r", "ढ़": "rh", "फ़": "f" };
const V: Record<string, string> = { अ: "a", आ: "a", इ: "i", ई: "i", उ: "u", ऊ: "u", ऋ: "ri", ए: "e", ऐ: "ai", ओ: "o", औ: "au" };
const M: Record<string, string> = { "ा": "a", "ि": "i", "ी": "i", "ु": "u", "ू": "u", "ृ": "ri", "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ं": "n", "ँ": "n", "ः": "h" };
function romanise(hi: string) {
  const ch = [...hi.normalize("NFC")];
  const vowelSign = (c?: string) => c !== undefined && c in M && c !== "ं" && c !== "ँ";
  let out = "";
  ch.forEach((c, i) => {
    if (C[c]) {
      const next = ch[i + 1], after = ch[i + 2];
      let a = vowelSign(next) || next === "्" ? "" : "a";
      // Silent inherent "a": at the end of a word (except one-letter words), or before a consonant that carries a vowel sign.
      if (a && (!next || /\s/.test(next)) && i > 0) a = "";
      else if (a && i > 0 && C[next ?? ""] && vowelSign(after) && ch[i - 1] !== "्" && ch[i - 1] !== "ा") a = "";
      out += C[c] + a;
    } else if (V[c]) out += V[c];
    else if (c in M) out += M[c];
    else if (c !== "्" && c !== "़") out += c;
  });
  return out;
}

export async function saveEvent(_prev: FormState, f: FormData): Promise<FormState> {
  const t = await adminT();
  await requireAdmin();
  if (!cmsConfigured()) return { error: t("सेटअप बाकी है: अभी सहेजा नहीं जा सकता।") };
  const id = f.get("id") ? cleanId(f.get("id")) : null;
  if (f.get("id") && !id) return { error: t("कार्यक्रम पहचाना नहीं गया।") };

  const katha = kathas.find((k) => k.slug === s(f, "katha"));
  const state = states.find((x) => x.slug === s(f, "state"));
  const start = s(f, "start", 10), end = s(f, "end", 10) || start, time = s(f, "startTime", 5) || "15:00";
  const cityHi = s(f, "cityHi", 80), venueHi = s(f, "venueHi", 120), contact = s(f, "contact", 10), liveUrl = s(f, "liveUrl", 300);
  if (!katha) return { error: t("कौन सी कथा है, चुनें।") };
  if (!DATE.test(start)) return { error: t("पहले दिन की तिथि चुनें।") };
  if (!DATE.test(end) || end < start) return { error: t("अंतिम दिन, पहले दिन के बाद का होना चाहिए।") };
  if (!TIME.test(time)) return { error: t("कथा का समय सही नहीं है।") };
  if (!state) return { error: t("राज्य चुनें।") };
  if (!cityHi) return { error: t("शहर या गाँव का नाम लिखें।") };
  if (!venueHi) return { error: t("कथा स्थल (पंडाल, मंदिर, मैदान) लिखें।") };
  if (contact && !/^[6-9]\d{9}$/.test(contact)) return { error: t("आयोजक का मोबाइल 10 अंकों का होना चाहिए।") };
  if (liveUrl && !/^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(liveUrl)) return { error: t("लाइव लिंक YouTube का होना चाहिए (https://youtube.com/…).") };

  const cityEn = s(f, "cityEn", 80), venueEn = s(f, "venueEn", 120);
  const lines = timeLines(time);
  const set: Record<string, unknown> = {
    katha: katha.slug, state: state.slug, start, end, startTime: time,
    titleHi: s(f, "titleHi", 120) || `${katha.name.hi}, ${cityHi}`,
    titleEn: s(f, "titleEn", 120) || (cityEn ? `${katha.name.en}, ${cityEn}` : katha.name.en),
    cityHi, venueHi, timeHi: lines.hi, timeEn: lines.en,
    featured: f.get("featured") === "on",
    hidden: false,
  };
  const optional = { cityEn, venueEn, organiserHi: s(f, "organiserHi", 100), contact, liveUrl, summaryHi: s(f, "summaryHi", 600), summaryEn: s(f, "summaryEn", 600) };
  const unset: string[] = [];
  for (const [k, v] of Object.entries(optional)) if (v) set[k] = v; else unset.push(k);

  try {
    const poster = await cmsImage(f.get("poster"));
    if (poster) set.poster = { ...poster, altHi: set.titleHi, altEn: set.titleEn };
    else if (f.get("removePoster") === "on") unset.push("poster");

    if (id) {
      await cmsMutate([{ patch: { id, set, ...(unset.length && { unset }) } }], "कार्यक्रम बदला");
    } else {
      // Web address: 2027-01-jaipur-shri-ram-katha; a number is added if it is taken.
      const base = `${start.slice(0, 7)}-${slugify(cityEn) || slugify(romanise(cityHi)) || "katha"}-${katha.slug}`;
      const taken = await cmsQuery<string[]>(`*[_type == "event" && slug.current match $p].slug.current`, { p: `${base}*` });
      let slug = base;
      for (let n = 2; taken.includes(slug); n++) slug = `${base}-${n}`;
      await cmsMutate([{ create: { _type: "event", slug: { _type: "slug", current: slug }, ...set } }], "नया कार्यक्रम");
    }
  } catch (err) {
    console.error("[admin] saveEvent", err);
    return { error: err instanceof Error && /फ़ोटो/.test(err.message) ? t(err.message) : t("सहेजा नहीं जा सका। इंटरनेट देखकर फिर से कोशिश करें।") };
  }
  await publishSite();
  redirect("/admin/events?ok=1");
}

/** Hide an event from the website (or show it again) without deleting it. */
export async function setEventHidden(f: FormData) {
  await requireAdmin();
  const id = cleanId(f.get("id"));
  if (!id || !cmsConfigured()) return;
  await cmsMutate([{ patch: { id, set: { hidden: f.get("hidden") === "1" } } }], f.get("hidden") === "1" ? "कार्यक्रम छुपाया" : "कार्यक्रम दिखाया");
  await publishSite();
  redirect("/admin/events?ok=1");
}
