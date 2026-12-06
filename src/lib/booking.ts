"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { neon } from "@neondatabase/serverless";
import { kathas, states } from "@/content/data";
import { SANITY } from "./sanity";

export type BookingState = {
  ok: boolean;
  /** The request was valid but could not be saved; the form offers WhatsApp/phone instead. */
  failed?: boolean;
  ref?: string;
  /** The same organiser already sent this request (same mobile, katha and date). */
  duplicate?: boolean;
  /** Too many requests from one connection, or the spam check failed. */
  blocked?: "rate" | "captcha";
  errors?: Partial<Record<Field, "required" | "phone" | "email" | "date">>;
};
type Field = "katha" | "date1" | "state" | "city" | "name" | "phone" | "email" | "days" | "consent";

/* Rate limit: 5 requests per connection per 10 minutes. Kept in memory, so it is per server
   instance: enough to stop a script hammering the form, alongside the honeypot and Turnstile. */
const WINDOW = 10 * 60_000, LIMIT = 5;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

/** Cloudflare Turnstile check. Skipped until TURNSTILE_SECRET_KEY is set. */
async function human(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", body: new URLSearchParams({ secret, response: token, remoteip: ip }), signal: AbortSignal.timeout(6000),
    });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch (err) {
    console.error("[booking] turnstile unreachable", err);
    return true; // Never turn a real organiser away because Cloudflare is slow.
  }
}

/** The reference is derived from mobile + katha + date, so sending the same request twice can't create two. */
const refFor = (d: { phone: string; katha: string; date1: string }) =>
  `MJ-${createHash("sha256").update(`${d.phone}|${d.katha}|${d.date1}`).digest("hex").slice(0, 7).toUpperCase()}`;

const str = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);

/**
 * Validates a katha booking request, saves it to Neon (permanent record) and the Studio (where the
 * office tracks it), and alerts the office on Telegram. Works with or without client JS.
 */
export async function submitBooking(_prev: BookingState, form: FormData): Promise<BookingState> {
  // Honeypot: real people never fill this hidden field.
  if (str(form, "company_website")) return { ok: true, ref: "—" };
  const h = await headers();
  const ip = h.get("x-nf-client-connection-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return { ok: false, blocked: "rate" };

  const data = {
    katha: str(form, "katha"),
    date1: str(form, "date1", 10),
    date2: str(form, "date2", 10),
    state: str(form, "state"),
    city: str(form, "city"),
    venue: str(form, "venue"),
    audience: str(form, "audience"),
    days: str(form, "days", 2).replace(/\D/g, ""),
    stay: str(form, "stay"),
    travel: str(form, "travel"),
    name: str(form, "name"),
    phone: str(form, "phone", 20).replace(/[^\d]/g, "").replace(/^(91|0)(?=\d{10}$)/, ""),
    email: str(form, "email"),
    org: str(form, "org"),
    message: str(form, "message", 1000),
  };

  const errors: BookingState["errors"] = {};
  for (const k of ["katha", "date1", "state", "city", "name"] as const) if (!data[k]) errors[k] = "required";
  if (!/^[6-9]\d{9}$/.test(data.phone)) errors.phone = "phone";
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = "email";
  if (data.days && (+data.days < 1 || +data.days > 30)) data.days = "";
  if (!form.get("consent")) errors.consent = "required";
  const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
  const today = new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);
  if (data.date1 && (!isDate(data.date1) || data.date1 < today)) errors.date1 = "date";
  if (data.date2 && (!isDate(data.date2) || data.date2 < today)) data.date2 = "";
  if (Object.keys(errors).length) return { ok: false, errors };
  if (!(await human(str(form, "cf-turnstile-response", 4096), ip))) return { ok: false, blocked: "captcha" };

  const ref = refFor(data);
  const locale = str(form, "locale", 2) === "en" ? "en" : "hi";
  const consentAt = new Date().toISOString();
  // Neon goes first: its unique reference tells us whether this request was already sent.
  const neonSaved = await saveToNeon(ref, locale, data, consentAt).then((v) => ({ status: "fulfilled" as const, value: v }), (reason) => ({ status: "rejected" as const, reason }));
  if (neonSaved.status === "fulfilled" && neonSaved.value === "duplicate") return { ok: true, ref, duplicate: true };
  // Saved if either store accepts it; the Telegram alert is best-effort and never blocks the visitor.
  const [sanitySaved] = await Promise.allSettled([saveToStudio(ref, locale, data, consentAt), alertOffice(ref, data)]);
  const stored = [neonSaved, sanitySaved];
  for (const r of stored) if (r.status === "rejected") console.error("[booking] save failed", ref, r.reason);
  if (!stored.some((r) => r.status === "fulfilled" && r.value)) {
    if (!process.env.DATABASE_URL && !process.env.SANITY_WRITE_TOKEN) {
      console.info(`[booking] ${ref} (no store configured)`, data);
      return { ok: true, ref };
    }
    return { ok: false, failed: true };
  }
  return { ok: true, ref };
}

type Booking = Record<string, string>;

/**
 * Permanent record in Neon Postgres over HTTP (one round trip, no pool to manage).
 * DATABASE_URL uses an insert-only role, so a leaked key can't read anyone's details.
 */
async function saveToNeon(ref: string, locale: string, d: Booking, consentAt: string): Promise<boolean | "duplicate"> {
  const url = process.env.DATABASE_URL;
  if (!url) return false;
  const sql = neon(url);
  const opt = (v: string) => v || null;
  try {
    await sql`
      INSERT INTO booking_requests (ref, katha, date1, date2, state, city, venue, audience, name, phone, email, org, message, locale, days, stay, travel, consent_at)
      VALUES (${ref}, ${d.katha}, ${d.date1}, ${opt(d.date2)}, ${d.state}, ${d.city}, ${opt(d.venue)}, ${opt(d.audience)},
              ${d.name}, ${d.phone}, ${opt(d.email)}, ${opt(d.org)}, ${opt(d.message)}, ${locale},
              ${d.days ? Number(d.days) : null}, ${opt(d.stay)}, ${opt(d.travel)}, ${consentAt})`;
  } catch (err) {
    // 23505: the reference already exists, i.e. the same request was sent before.
    if ((err as { code?: string }).code === "23505") return "duplicate";
    throw err;
  }
  return true;
}

const kathaName = (slug: string) => kathas.find((k) => k.slug === slug)?.name.hi ?? slug;
const stateName = (slug: string) => states.find((s) => s.slug === slug)?.name.hi ?? slug;

/**
 * Working copy in the Studio ("Katha booking enquiry"), where the office sets a status and notes.
 * The id is the reference, so a retry can never duplicate it, and the "enquiries." path keeps it
 * private: the dataset is publicly readable, but documents with a dotted id need a token.
 */
async function saveToStudio(ref: string, locale: string, d: Booking, consentAt: string): Promise<boolean> {
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) return false;
  const doc: Record<string, string | number> = Object.fromEntries(Object.entries({ ...d, katha: kathaName(d.katha), state: stateName(d.state) }).filter(([, v]) => v));
  if (d.days) doc.days = Number(d.days);
  const res = await fetch(`https://${SANITY.projectId}.api.sanity.io/v${SANITY.apiVersion}/data/mutate/${SANITY.dataset}`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      mutations: [{
        createIfNotExists: {
          _id: `enquiries.${ref}`, _type: "enquiry", status: "new", ref, locale, receivedAt: consentAt, consentAt,
          title: `${d.name} • ${doc.katha} • ${d.city} • ${d.date1}`, ...doc,
        },
      }],
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Sanity HTTP ${res.status}`);
  return true;
}

/** Instant Telegram message to the office (free). TELEGRAM_CHAT_ID may list several ids, comma-separated. */
async function alertOffice(ref: string, d: Booking) {
  const { TELEGRAM_BOT_TOKEN: bot, TELEGRAM_CHAT_ID: chats } = process.env;
  if (!bot || !chats) return;
  const text = [
    `🙏 नया कथा बुकिंग अनुरोध ${ref}`,
    `${kathaName(d.katha)}`,
    `📅 ${d.date1}${d.date2 ? ` / ${d.date2}` : ""}`,
    `📍 ${[d.venue, d.city, stateName(d.state)].filter(Boolean).join(", ")}`,
    `👤 ${d.name}${d.org ? ` (${d.org})` : ""}`,
    `📞 +91 ${d.phone}`,
    d.days && `🗓 ${d.days} दिन`,
    d.audience && `👥 ${d.audience}`,
    d.stay && `🏠 ठहराव: ${d.stay}`,
    d.travel && `🚆 यात्रा: ${d.travel}`,
    d.email && `✉️ ${d.email}`,
    d.message && `💬 ${d.message}`,
    "\nhttps://manas-baba.sanity.studio",
  ].filter(Boolean).join("\n");
  const results = await Promise.allSettled(chats.split(",").map((chat) =>
    fetch(`https://api.telegram.org/bot${bot}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chat.trim(), text, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    }).then((r) => { if (!r.ok) throw new Error(`Telegram HTTP ${r.status}`); }),
  ));
  for (const r of results) if (r.status === "rejected") console.error("[booking] alert failed", ref, r.reason);
}
