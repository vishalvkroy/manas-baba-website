import "server-only";
import { SANITY } from "./sanity";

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
    signal: AbortSignal.timeout(20_000),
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

export async function cmsMutate(mutations: Mutation[]) {
  return call<{ results: { id: string }[] }>(`/data/mutate/${SANITY.dataset}?returnIds=true&visibility=sync`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ mutations }),
  });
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
