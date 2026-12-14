"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { cleanId, cmsConfigured, cmsImage, cmsMutate, cmsQuery } from "@/lib/cms";
import { publishSite } from "@/lib/publish";
import { kathas } from "@/content/data";
import type { FormState } from "./events/actions";
import { adminT } from "./lang";

const s = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
const ref = (f: FormData, k: string) => { const id = f.get(k) ? cleanId(f.get(k)) : null; return id && { _type: "reference", _ref: id }; };
const YT = /^https:\/\/(www\.|m\.)?(youtube\.com\/(watch\?v=|shorts\/|live\/)|youtu\.be\/)[\w-]{11}/;
const FAILED = "सहेजा नहीं जा सका। इंटरनेट देखकर फिर से कोशिश करें।";
const failed = (err: unknown) => (err instanceof Error && /फ़ोटो/.test(err.message) ? err.message : FAILED);
const BACK: Record<string, string> = { message: "/admin/messages", video: "/admin/videos", photo: "/admin/photos" };
const NAME: Record<string, string> = { message: "संदेश", video: "वीडियो", photo: "फ़ोटो" };
// फ़ोटो is feminine in Hindi: नई फ़ोटो, फ़ोटो बदली.
const said = (type: string, verb: "नया" | "बदला" | "छुपाया" | "दिखाया") =>
  type === "photo" ? (verb === "नया" ? "नई फ़ोटो" : `फ़ोटो ${verb.replace(/ा$/, "ी")}`) : verb === "नया" ? `नया ${NAME[type]}` : `${NAME[type]} ${verb}`;

/** Splits values into set/unset so an emptied field is removed rather than saved blank. */
function split(values: Record<string, unknown>) {
  const set: Record<string, unknown> = {}, unset: string[] = [];
  for (const [k, v] of Object.entries(values)) if (v || v === false) set[k] = v; else unset.push(k);
  return { set, unset };
}
async function save(type: string, id: string | null, values: Record<string, unknown>, extra: Record<string, unknown> = {}) {
  const { set, unset } = split(values);
  if (id) await cmsMutate([{ patch: { id, set, ...(unset.length && { unset }) } }], said(type, "बदला"));
  else await cmsMutate([{ create: { _type: type, ...extra, ...set } }], said(type, "नया"));
}
const idFrom = (f: FormData) => (f.get("id") ? cleanId(f.get("id")) : null);

/** Hide or show any message, video or photo. */
export async function setMediaHidden(f: FormData) {
  await requireAdmin();
  const id = cleanId(f.get("id")), type = s(f, "type"), hidden = f.get("hidden") === "1";
  if (!id || !BACK[type] || !cmsConfigured()) return;
  await cmsMutate([{ patch: { id, set: { hidden } } }], said(type, hidden ? "छुपाया" : "दिखाया"));
  await publishSite();
  redirect(`${BACK[type]}?ok=1`);
}

export async function saveMessage(_prev: FormState, f: FormData): Promise<FormState> {
  const t = await adminT();
  await requireAdmin();
  if (!cmsConfigured()) return { error: t("सेटअप बाकी है: अभी सहेजा नहीं जा सकता।") };
  const id = idFrom(f);
  if (f.get("id") && !id) return { error: t("संदेश पहचाना नहीं गया।") };
  const titleHi = s(f, "titleHi", 120), textHi = s(f, "textHi", 2000), youtubeUrl = s(f, "youtubeUrl", 300);
  const video = f.get("video") ? cleanId(f.get("video")) : null;
  const until = s(f, "until", 10);
  if (!titleHi) return { error: t("संदेश का शीर्षक लिखें।") };
  if (youtubeUrl && !YT.test(youtubeUrl)) return { error: t("YouTube लिंक सही नहीं है।") };
  if (!video && !youtubeUrl && !textHi && f.get("keepVideo") !== "1") return { error: t("वीडियो, YouTube लिंक या संदेश के शब्द, कम से कम एक डालें।") };
  if (until && !/^\d{4}-\d{2}-\d{2}$/.test(until)) return { error: t("तिथि सही नहीं है।") };
  const values: Record<string, unknown> = {
    titleHi, textHi, youtubeUrl, titleEn: s(f, "titleEn", 120), textEn: s(f, "textEn", 2000),
    event: ref(f, "event"), pinHome: f.get("pinHome") === "on", showUntil: until && `${until}T23:59:59+05:30`,
  };
  if (video) values.video = { _type: "file", asset: { _type: "reference", _ref: video } };
  else if (f.get("keepVideo") !== "1") values.video = null;
  try {
    const cover = await cmsImage(f.get("cover"));
    if (cover) values.cover = cover;
    else if (f.get("removeCover") === "on") values.cover = null;
    await save("message", id, values, { date: new Date().toISOString(), hidden: false });
  } catch (err) {
    console.error("[admin] saveMessage", err);
    return { error: t(failed(err)) };
  }
  await publishSite();
  redirect("/admin/messages?ok=1");
}

/** Title from YouTube's public oEmbed endpoint, when the office leaves the title empty. */
async function youtubeTitle(url: string) {
  try {
    const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`, { signal: AbortSignal.timeout(5000) });
    return r.ok ? String(((await r.json()) as { title?: string }).title ?? "").slice(0, 150) : "";
  } catch {
    return "";
  }
}

export async function saveVideo(_prev: FormState, f: FormData): Promise<FormState> {
  const t = await adminT();
  await requireAdmin();
  if (!cmsConfigured()) return { error: t("सेटअप बाकी है: अभी सहेजा नहीं जा सकता।") };
  const id = idFrom(f);
  if (f.get("id") && !id) return { error: t("वीडियो पहचाना नहीं गया।") };
  const youtubeUrl = s(f, "youtubeUrl", 300), kind = s(f, "kind", 20), katha = s(f, "katha", 60);
  if (!YT.test(youtubeUrl)) return { error: t("YouTube का लिंक डालें (YouTube ऐप में Share → Copy link)।") };
  const titleHi = s(f, "titleHi", 150) || (await youtubeTitle(youtubeUrl));
  if (!titleHi) return { error: t("वीडियो का नाम लिखें।") };
  try {
    if (!id && (await cmsQuery<number>(`count(*[_type == "video" && youtubeUrl == $u])`, { u: youtubeUrl }))) return { error: t("यह वीडियो पहले से जुड़ा है।") };
    await save("video", id, {
      titleHi, youtubeUrl, titleEn: s(f, "titleEn", 150), event: ref(f, "event"),
      kind: ["katha", "pravachan", "bhajan", "short"].includes(kind) ? kind : /\/shorts\//.test(youtubeUrl) ? "short" : null,
      katha: kathas.some((k) => k.slug === katha) ? katha : null,
    }, { hidden: false });
  } catch (err) {
    console.error("[admin] saveVideo", err);
    return { error: t(FAILED) };
  }
  await publishSite();
  redirect("/admin/videos?ok=1");
}

/** One photo per call, so a phone can send twenty photos one after another with a progress count. */
export async function addPhoto(f: FormData): Promise<FormState> {
  const t = await adminT();
  await requireAdmin();
  if (!cmsConfigured()) return { error: t("सेटअप बाकी है।") };
  try {
    const image = await cmsImage(f.get("image"));
    if (!image) return { error: t("फ़ोटो नहीं मिली।") };
    const kind = s(f, "kind", 20);
    await save("photo", null, {
      image, altHi: s(f, "altHi", 150) || t("महाराज जी की कथा से"), event: ref(f, "event"),
      kind: ["katha", "darshan", "portrait"].includes(kind) ? kind : "katha",
    }, { hidden: false });
    return null;
  } catch (err) {
    console.error("[admin] addPhoto", err);
    return { error: t(failed(err)) };
  }
}

/** Called once after a batch of photos, so the site rebuilds once. */
export async function photosDone() {
  await requireAdmin();
  await publishSite();
}

export async function savePhoto(f: FormData) {
  const t = await adminT();
  await requireAdmin();
  const id = cleanId(f.get("id"));
  if (!id || !cmsConfigured()) return;
  await save("photo", id, { altHi: s(f, "altHi", 150) || t("महाराज जी की कथा से"), event: ref(f, "event") });
  await publishSite();
  redirect("/admin/photos?ok=1");
}
