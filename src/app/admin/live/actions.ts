"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { cmsConfigured, cmsMutate, cmsQuery } from "@/lib/cms";
import { publishSite } from "@/lib/publish";
import type { FormState } from "../events/actions";
import { adminT } from "../lang";

const settingsId = () => cmsQuery<string | null>(`*[_type == "settings"] | order(_updatedAt desc)[0]._id`);

export async function startLive(_prev: FormState, f: FormData): Promise<FormState> {
  const t = await adminT();
  await requireAdmin();
  if (!cmsConfigured()) return { error: t("सेटअप बाकी है: अभी सहेजा नहीं जा सकता।") };
  const url = String(f.get("url") ?? "").trim().slice(0, 300);
  const hours = Number(f.get("hours"));
  if (!/^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(url)) return { error: t("YouTube का लिंक डालें (https://youtube.com/…).") };
  if (![1, 2, 3, 4, 6, 8].includes(hours)) return { error: t("कितनी देर लाइव रहेंगे, चुनें।") };
  try {
    const id = await settingsId();
    if (!id) return { error: t("संपर्क विवरण (settings) नहीं मिला।") };
    await cmsMutate([{ patch: { id, set: { liveNowUrl: url, liveNowTitle: String(f.get("title") ?? "").trim().slice(0, 100), liveNowUntil: new Date(Date.now() + hours * 36e5).toISOString() } } }], "लाइव चालू");
  } catch (err) {
    console.error("[admin] startLive", err);
    return { error: t("सहेजा नहीं जा सका। फिर से कोशिश करें।") };
  }
  await publishSite();
  redirect("/admin/live?ok=1");
}

export async function stopLive() {
  await requireAdmin();
  const id = cmsConfigured() ? await settingsId() : null;
  if (!id) return;
  await cmsMutate([{ patch: { id, unset: ["liveNowUrl", "liveNowTitle", "liveNowUntil"] } }], "लाइव बंद");
  await publishSite();
  redirect("/admin/live?ok=1");
}
