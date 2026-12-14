"use server";

import { redirect } from "next/navigation";
import { db, requireAdmin } from "@/lib/admin";
import { cmsConfigured, cmsMutate } from "@/lib/cms";
import { publishSite } from "@/lib/publish";

/**
 * Puts a document back the way it was before one logged change. A change that created something
 * has no earlier copy, so undoing it takes the item off the website instead of deleting it.
 */
export async function undoChange(f: FormData) {
  await requireAdmin();
  const logId = String(f.get("log") ?? "");
  if (!/^\d{1,18}$/.test(logId) || !cmsConfigured()) return;
  const [row] = (await db()`SELECT action, doc_type, doc_id, before FROM admin_log WHERE id = ${logId}`) as {
    action: string; doc_type: string | null; doc_id: string | null; before: Record<string, unknown> | null;
  }[];
  if (!row?.doc_id) redirect("/admin/history");
  const note = `↩ वापस किया: ${row.action}`;
  if (row.before) {
    const { _rev, _updatedAt, _createdAt, ...doc } = row.before;
    void _rev; void _updatedAt; void _createdAt;
    await cmsMutate([{ createOrReplace: doc }], note);
  } else {
    await cmsMutate([{ patch: { id: row.doc_id, set: row.doc_type === "promo" ? { active: false } : { hidden: true } } }], note);
  }
  await publishSite();
  redirect("/admin/history?ok=1");
}
