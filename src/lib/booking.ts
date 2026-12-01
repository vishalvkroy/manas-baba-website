"use server";

import { randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";

export type BookingState = {
  ok: boolean;
  /** The request was valid but could not be saved; the form offers WhatsApp/phone instead. */
  failed?: boolean;
  ref?: string;
  errors?: Partial<Record<"katha" | "date1" | "state" | "city" | "name" | "phone", "required" | "phone">>;
};

const str = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);

/** Validates a katha booking request and alerts the office. Works with or without client JS. */
export async function submitBooking(_prev: BookingState, form: FormData): Promise<BookingState> {
  // Honeypot: real people never fill this hidden field.
  if (str(form, "company_website")) return { ok: true, ref: "—" };

  const data = {
    katha: str(form, "katha"),
    date1: str(form, "date1", 10),
    date2: str(form, "date2", 10),
    state: str(form, "state"),
    city: str(form, "city"),
    venue: str(form, "venue"),
    audience: str(form, "audience"),
    name: str(form, "name"),
    phone: str(form, "phone", 20).replace(/[^\d]/g, "").replace(/^(91|0)(?=\d{10}$)/, ""),
    email: str(form, "email"),
    org: str(form, "org"),
    message: str(form, "message", 1000),
  };

  const errors: BookingState["errors"] = {};
  for (const k of ["katha", "date1", "state", "city", "name"] as const) if (!data[k]) errors[k] = "required";
  if (!/^[6-9]\d{9}$/.test(data.phone)) errors.phone = "phone";
  const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
  if (data.date1 && !isDate(data.date1)) errors.date1 = "required";
  if (data.date2 && !isDate(data.date2)) data.date2 = "";
  if (Object.keys(errors).length) return { ok: false, errors };

  const ref = `MJ-${randomBytes(3).toString("hex").toUpperCase()}`;
  const locale = str(form, "locale", 2) === "en" ? "en" : "hi";
  // Saving is the source of truth; alerts are best-effort and never block the visitor.
  const [saved] = await Promise.allSettled([saveBooking(ref, locale, data), notifyOffice(ref, data)]);
  if (saved.status === "rejected") {
    console.error("[booking] save failed", ref, saved.reason);
    return { ok: false, failed: true };
  }
  return { ok: true, ref };
}

/**
 * Stores the request in Neon Postgres over HTTP (one round trip, no pool to manage).
 * DATABASE_URL uses an insert-only role, so a leaked key can't read anyone's details.
 */
async function saveBooking(ref: string, locale: string, d: Record<string, string>) {
  const url = process.env.DATABASE_URL;
  if (!url) return; // local dev without a database: fall back to the log in notifyOffice
  const sql = neon(url);
  const opt = (v: string) => v || null;
  await sql`
    INSERT INTO booking_requests (ref, katha, date1, date2, state, city, venue, audience, name, phone, email, org, message, locale)
    VALUES (${ref}, ${d.katha}, ${d.date1}, ${opt(d.date2)}, ${d.state}, ${d.city}, ${opt(d.venue)}, ${opt(d.audience)},
            ${d.name}, ${d.phone}, ${opt(d.email)}, ${opt(d.org)}, ${opt(d.message)}, ${locale})`;
}

/**
 * Sends the request to the office. Uses plain fetch (no SDKs):
 *  - BOOKING_WEBHOOK_URL: any webhook (Sanity, Google Sheet script, Zapier, WhatsApp provider)
 *  - RESEND_API_KEY + BOOKING_EMAIL_TO: email via Resend's HTTP API
 */
async function notifyOffice(ref: string, data: Record<string, string>) {
  const lines = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
  const jobs: Promise<unknown>[] = [];
  const { BOOKING_WEBHOOK_URL: hook, RESEND_API_KEY: key, BOOKING_EMAIL_TO: to } = process.env;

  if (hook) {
    jobs.push(fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ref, ...data }) }));
  }
  if (key && to) {
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({ from: process.env.BOOKING_EMAIL_FROM ?? "Booking <onboarding@resend.dev>", to, subject: `Katha booking ${ref}`, text: lines }),
      }),
    );
  }
  if (!jobs.length && !process.env.DATABASE_URL) console.info(`[booking] ${ref}\n${lines}`);
  const results = await Promise.allSettled(jobs);
  for (const r of results) if (r.status === "rejected") console.error("[booking] notify failed", r.reason);
}
