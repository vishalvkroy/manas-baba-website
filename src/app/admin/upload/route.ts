import { isAdmin } from "@/lib/admin";
import { cmsConfigured, cmsVideo, VIDEO_MAX, VIDEO_TYPES } from "@/lib/cms";
import { adminT } from "../lang";

/** Video upload for messages: the phone sends the raw file here, it goes on to Sanity, the asset id comes back. */
export async function POST(req: Request) {
  const t = await adminT();
  if (!(await isAdmin())) return Response.json({ error: t("फिर से लॉग इन करें।") }, { status: 401 });
  if (!cmsConfigured()) return Response.json({ error: t("सेटअप बाकी है।") }, { status: 503 });
  const type = req.headers.get("content-type") ?? "";
  const length = Number(req.headers.get("content-length"));
  if (!VIDEO_TYPES.has(type)) return Response.json({ error: t("वीडियो MP4, MOV या WebM होना चाहिए।") }, { status: 415 });
  if (!length || length > VIDEO_MAX) return Response.json({ error: t("वीडियो 50 MB से छोटा हो। लंबे वीडियो के लिए YouTube लिंक डालें।") }, { status: 413 });
  if (!req.body) return Response.json({ error: t("वीडियो नहीं मिला।") }, { status: 400 });
  try {
    const id = await cmsVideo(req.body, type, length, decodeURIComponent(req.headers.get("x-filename") ?? ""));
    return Response.json({ id });
  } catch (err) {
    console.error("[admin] upload", err);
    return Response.json({ error: t("वीडियो अपलोड नहीं हो पाया। फिर से कोशिश करें।") }, { status: 502 });
  }
}
