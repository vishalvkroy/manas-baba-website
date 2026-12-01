"use server";

import { randomBytes } from "node:crypto";

export type BookingState = {
  ok: boolean;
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
  if (Object.keys(errors).length) return { ok: false, errors };

  const ref = `MJ-${randomBytes(3).toString("hex").toUpperCase()}`;
  await notifyOffice(ref, data);
  return { ok: true, ref };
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
  if (!jobs.length) console.info(`[booking] ${ref}\n${lines}`);
  const results = await Promise.allSettled(jobs);
  for (const r of results) if (r.status === "rejected") console.error("[booking] notify failed", r.reason);
}
