"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { COOKIE, STATUSES, db, loginBlocked, newSession, passwordMatches, requireAdmin, type Status } from "@/lib/admin";
import { allow } from "@/lib/rate-limit";
import { adminT } from "./lang";

const ipOf = async () => {
  const h = await headers();
  return h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
};

export async function login(_prev: string | null, form: FormData): Promise<string | null> {
  const t = await adminT();
  const ip = await ipOf();
  if (!(await allow("LOGIN_LIMIT", ip)) || loginBlocked(ip)) return t("बहुत बार गलत पासवर्ड। 15 मिनट बाद प्रयास करें।");
  if (!passwordMatches(String(form.get("password") ?? ""))) {
    loginBlocked(ip, true);
    return t("पासवर्ड सही नहीं है।");
  }
  const s = newSession(String(form.get("name") ?? "").trim());
  (await cookies()).set(COOKIE, s.value, { httpOnly: true, secure: true, sameSite: "strict", path: "/admin", maxAge: s.maxAge });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
  redirect("/admin/login");
}

const idOf = (form: FormData) => {
  const id = String(form.get("id") ?? "");
  if (!/^\d{1,18}$/.test(id)) throw new Error("bad id");
  return id;
};

export async function setStatus(form: FormData) {
  await requireAdmin();
  const status = String(form.get("status")) as Status;
  if (!STATUSES.includes(status)) throw new Error("bad status");
  await db()`UPDATE booking_requests SET status = ${status}, updated_at = now() WHERE id = ${idOf(form)}`;
  revalidatePath("/admin/enquiries");
}

export async function saveNote(form: FormData) {
  await requireAdmin();
  const notes = String(form.get("notes") ?? "").trim().slice(0, 4000) || null;
  const fu = String(form.get("follow_up") ?? "");
  const followUp = /^\d{4}-\d{2}-\d{2}$/.test(fu) ? fu : null;
  await db()`UPDATE booking_requests SET notes = ${notes}, follow_up = ${followUp}, updated_at = now() WHERE id = ${idOf(form)}`;
  revalidatePath("/admin/enquiries");
}
