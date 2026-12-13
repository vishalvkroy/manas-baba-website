import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { neon } from "@neondatabase/serverless";

/*
 * Office dashboard auth: one shared password (Worker secret ADMIN_PASSWORD), and a signed,
 * HttpOnly session cookie. The signing key is derived from the password and DATABASE_URL, so
 * changing the password signs everyone out and no extra secret is needed.
 */
export const COOKIE = "mj_admin";
const DAYS = 7; // Sessions expire weekly; changing ADMIN_PASSWORD signs everyone out at once.

const key = () => {
  const pw = process.env.ADMIN_PASSWORD;
  return pw ? createHash("sha256").update(`${pw}|${process.env.DATABASE_URL ?? ""}|mj-admin`).digest() : null;
};
const sign = (k: Buffer, exp: string) => createHmac("sha256", k).update(exp).digest("base64url");
const same = (a: string, b: string) => {
  const x = createHash("sha256").update(a).digest(), y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
};

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD && process.env.DATABASE_URL);

export function passwordMatches(input: string) {
  const pw = process.env.ADMIN_PASSWORD;
  return Boolean(pw) && same(input, pw!);
}

export function newSession() {
  const k = key()!;
  const exp = String(Date.now() + DAYS * 86_400_000);
  return { value: `${exp}.${sign(k, exp)}`, maxAge: DAYS * 86_400 };
}

export async function isAdmin() {
  const k = key();
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!k || !raw) return false;
  const [exp, mac] = raw.split(".");
  return Boolean(exp && mac) && Number(exp) > Date.now() && same(mac, sign(k, exp));
}

/** Call first in every admin page, route and action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

/* Login throttle: 5 wrong passwords per connection per 15 minutes (per Worker isolate). */
const fails = new Map<string, number[]>();
export function loginBlocked(ip: string, failed = false) {
  const now = Date.now();
  const recent = (fails.get(ip) ?? []).filter((t) => now - t < 15 * 60_000);
  if (failed) recent.push(now);
  fails.set(ip, recent);
  if (fails.size > 2000) fails.clear();
  return recent.length >= 5;
}

export const STATUSES = ["new", "contacted", "confirmed", "declined"] as const;
export type Status = (typeof STATUSES)[number];
export const statusLabel: Record<Status, string> = { new: "नया", contacted: "संपर्क हुआ", confirmed: "तय", declined: "अस्वीकृत" };

export type Enquiry = {
  id: string; ref: string; katha: string; date1: string; date2: string | null; country: string; state: string | null; city: string;
  venue: string | null; audience: string | null; name: string; phone: string; email: string | null; org: string | null;
  message: string | null; locale: string; status: Status; created_at: string; days: number | null; stay: string | null;
  travel: string | null; notes: string | null; follow_up: string | null; updated_at: string | null;
};

export const db = () => neon(process.env.DATABASE_URL!);

/** IST calendar date, YYYY-MM-DD. */
export const todayIST = () => new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10);

export type Filter = { view: Status | "all" | "today"; q?: string; katha?: string; state?: string };

// Dates come back as plain strings (YYYY-MM-DD, ISO times) rather than JS Dates.
const COLS = `id::text, ref, katha, date1::text, date2::text, country, state, city, venue, audience, name, phone, email, org, message,
  locale, status, to_char(created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS created_at, days, stay, travel,
  notes, follow_up::text, updated_at::text`;

/** Filtered enquiries plus per-view counts, in two round trips. */
export async function listEnquiries(f: Filter, limit = 300) {
  const sql = db();
  const where: string[] = [];
  const params: unknown[] = [];
  const p = (v: unknown) => (params.push(v), `$${params.length}`);
  if (f.view === "today") where.push(`follow_up <= ${p(todayIST())} AND status IN ('new','contacted')`);
  else if (f.view !== "all") where.push(`status = ${p(f.view)}`);
  if (f.katha) where.push(`katha = ${p(f.katha)}`);
  if (f.state) where.push(`state = ${p(f.state)}`);
  if (f.q) {
    const like = p(`%${f.q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`);
    where.push(`(name ILIKE ${like} OR phone ILIKE ${like} OR city ILIKE ${like} OR ref ILIKE ${like} OR org ILIKE ${like} OR coalesce(notes,'') ILIKE ${like})`);
  }
  const order = f.view === "today" ? "follow_up ASC, created_at DESC" : f.view === "confirmed" ? "date1 ASC" : "created_at DESC";
  const [rows, counts] = await Promise.all([
    sql.query(`SELECT ${COLS} FROM booking_requests ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY ${order} LIMIT ${limit}`, params),
    sql`SELECT status, count(*)::int AS n,
               count(*) FILTER (WHERE follow_up <= ${todayIST()} AND status IN ('new','contacted'))::int AS due
        FROM booking_requests GROUP BY status`,
  ]);
  const count: Record<string, number> = { all: 0, today: 0 };
  for (const r of counts as { status: string; n: number; due: number }[]) {
    count[r.status] = r.n; count.all += r.n; count.today += r.due;
  }
  return { rows: rows as unknown as Enquiry[], count };
}

/** Current time, for server-rendered admin pages (always dynamic, so render-time clocks are fine). */
export const nowMs = () => Date.now();
