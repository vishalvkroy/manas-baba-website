"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { cleanId, cmsConfigured, cmsImage, cmsMutate } from "@/lib/cms";
import { publishSite } from "@/lib/publish";
import type { FormState } from "../events/actions";
import { adminT } from "../lang";

const s = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
const PLACES = ["home", "events", "strip"];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function saveBanner(_prev: FormState, f: FormData): Promise<FormState> {
  const t = await adminT();
  await requireAdmin();
  if (!cmsConfigured()) return { error: t("सेटअप बाकी है: अभी सहेजा नहीं जा सकता।") };
  const id = f.get("id") ? cleanId(f.get("id")) : null;
  if (f.get("id") && !id) return { error: t("बैनर पहचाना नहीं गया।") };
  const titleHi = s(f, "titleHi", 90);
  const placement = f.getAll("placement").map(String).filter((p) => PLACES.includes(p));
  const from = s(f, "from", 10), until = s(f, "until", 10), link = s(f, "link", 300);
  const eventId = f.get("event") ? cleanId(f.get("event")) : null;
  if (!titleHi) return { error: t("बैनर पर क्या लिखना है, शीर्षक लिखें।") };
  if (!placement.length) return { error: t("कहाँ दिखाना है, कम से कम एक जगह चुनें।") };
  if ((from && !DATE.test(from)) || (until && !DATE.test(until)) || (from && until && until < from)) return { error: t("तिथियाँ सही नहीं हैं।") };
  if (link && !/^(https:\/\/|tel:\+?\d{10,13}$)/.test(link)) return { error: t("लिंक https:// से शुरू होना चाहिए (या tel:+91…).") };

  const set: Record<string, unknown> = { titleHi, placement, active: f.get("active") === "on", priority: 0 };
  const optional: Record<string, unknown> = {
    titleEn: s(f, "titleEn", 90), textHi: s(f, "textHi", 160), textEn: s(f, "textEn", 160), link,
    showFrom: from && `${from}T00:00:00+05:30`, showUntil: until && `${until}T23:59:59+05:30`,
    event: eventId && { _type: "reference", _ref: eventId },
  };
  const unset: string[] = [];
  for (const [k, v] of Object.entries(optional)) if (v) set[k] = v; else unset.push(k);
  try {
    const image = await cmsImage(f.get("image"));
    if (image) set.image = image;
    else if (f.get("removeImage") === "on") unset.push("image");
    if (id) await cmsMutate([{ patch: { id, set, ...(unset.length && { unset }) } }], "बैनर बदला");
    else await cmsMutate([{ create: { _type: "promo", ...set } }], "नया बैनर");
  } catch (err) {
    console.error("[admin] saveBanner", err);
    return { error: err instanceof Error && /फ़ोटो/.test(err.message) ? t(err.message) : t("सहेजा नहीं जा सका। फिर से कोशिश करें।") };
  }
  await publishSite();
  redirect("/admin/banners?ok=1");
}

export async function setBannerActive(f: FormData) {
  await requireAdmin();
  const id = cleanId(f.get("id"));
  if (!id || !cmsConfigured()) return;
  await cmsMutate([{ patch: { id, set: { active: f.get("active") === "1" } } }], f.get("active") === "1" ? "बैनर चालू" : "बैनर बंद");
  await publishSite();
  redirect("/admin/banners?ok=1");
}
