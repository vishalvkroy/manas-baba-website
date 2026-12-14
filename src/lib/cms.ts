import "server-only";
import { SANITY } from "./sanity";
import { adminName, db } from "./admin";

/*
 * Writes for the Hindi admin panel. Talks to the Sanity HTTP API directly (no SDK) with the Worker
 * secret SANITY_EDITOR_TOKEN, a token with the Editor role only. Reads here skip the CDN so the
 * office sees its own change at once.
 */
// CMS_API_BASE only points tests at a local stand-in.
const API = process.env.CMS_API_BASE || `https://${SANITY.projectId}.api.sanity.io/v${SANITY.apiVersion}`;
// Falls back to the older SANITY_WRITE_TOKEN (wider rights) until an Editor-only key is added.
const token = () => process.env.SANITY_EDITOR_TOKEN || process.env.SANITY_WRITE_TOKEN;
export const cmsConfigured = () => Boolean(token());

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { authorization: `Bearer ${token()}`, ...(init.headers ?? {}) },
    cache: "no-store",
    signal: init.signal ?? AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Sanity ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return (await res.json()) as T;
}

export async function cmsQuery<T>(groq: string, params: Record<string, unknown> = {}): Promise<T> {
  const qs = new URLSearchParams({ query: groq, perspective: "published" });
  for (const [k, v] of Object.entries(params)) qs.set(`$${k}`, JSON.stringify(v));
  return (await call<{ result: T }>(`/data/query/${SANITY.dataset}?${qs}`)).result;
}

export type Mutation =
  | { create: Record<string, unknown> }
  | { createOrReplace: Record<string, unknown> }
  | { patch: { id: string; set?: Record<string, unknown>; unset?: string[] } };

const idOf = (m: Mutation) => ("patch" in m ? m.patch.id : "createOrReplace" in m ? String(m.createOrReplace._id) : null);

/**
 * Applies the mutations, then records each touched document in Neon admin_log with its copy from
 * before the change (none for a new document), so /admin/history can show and undo it.
 */
export async function cmsMutate(mutations: Mutation[], action: string) {
  const ids = mutations.map(idOf).filter((x): x is string => Boolean(x));
  const before = ids.length ? await cmsQuery<Record<string, unknown>[]>(`*[_id in $ids]`, { ids }) : [];
  const res = await call<{ results: { id: string }[] }>(`/data/mutate/${SANITY.dataset}?returnIds=true&visibility=sync`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ mutations }),
  });
  try {
    const who = await adminName(), sql = db();
    await Promise.all(mutations.map((m, i) => {
      const id = idOf(m) ?? res.results[i]?.id;
      const doc = before.find((d) => d._id === id);
      const type = "create" in m ? m.create._type : doc?._type;
      const t = ("create" in m ? m.create : "createOrReplace" in m ? m.createOrReplace : { ...doc, ...m.patch.set }) as Record<string, unknown>;
      return sql`INSERT INTO admin_log (who, action, doc_type, doc_id, title, before)
                 VALUES (${who}, ${action}, ${type ?? null}, ${id ?? null}, ${String(t.titleHi ?? t.altHi ?? t.liveNowTitle ?? "").slice(0, 200) || null}, ${doc ? JSON.stringify(doc) : null})`;
    }));
  } catch (err) {
    console.error("[admin] log", err); // The change itself went through; only its history line is missing.
  }
  return res;
}

const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
/** Uploads a photo and returns a Sanity image field value, or undefined when no file was chosen. */
export async function cmsImage(file: FormDataEntryValue | null) {
  if (!(file instanceof File) || file.size === 0) return undefined;
  if (!IMAGE_TYPES.has(file.type)) throw new Error("फ़ोटो JPG, PNG या WebP होनी चाहिए।");
  if (file.size > 8 * 1024 * 1024) throw new Error("फ़ोटो 8 MB से छोटी होनी चाहिए।");
  const safe = file.name.replace(/[^\w.-]/g, "_").slice(-60) || "photo.jpg";
  const { document } = await call<{ document: { _id: string } }>(`/assets/images/${SANITY.dataset}?filename=${encodeURIComponent(safe)}`, {
    method: "POST",
    headers: { "content-type": file.type },
    body: await file.arrayBuffer(),
  });
  return { _type: "image", asset: { _type: "reference", _ref: document._id } };
}

/** Sanity document ids we accept from forms: letters, digits, dots, dashes, underscores. */
export const cleanId = (v: FormDataEntryValue | null) => {
  const id = String(v ?? "");
  return /^[\w.-]{1,128}$/.test(id) && !id.startsWith("drafts.") ? id : null;
};

export const VIDEO_TYPES = new Set(["video/mp4", "video/quicktime", "video/webm"]);
export const VIDEO_MAX = 50 * 1024 * 1024;
/** Streams an uploaded video straight to Sanity (no buffering in the Worker) and returns its asset id. */
export async function cmsVideo(body: ReadableStream<Uint8Array>, type: string, length: number, name: string) {
  const safe = name.replace(/[^\w.-]/g, "_").slice(-60) || "video.mp4";
  const { document } = await call<{ document: { _id: string } }>(`/assets/files/${SANITY.dataset}?filename=${encodeURIComponent(safe)}`, {
    method: "POST",
    headers: { "content-type": type, "content-length": String(length) },
    body,
    // Node's fetch (local dev) needs this for a streamed body; Workers ignore it.
    ...({ duplex: "half" } as object),
    signal: AbortSignal.timeout(300_000),
  });
  return document._id;
}
