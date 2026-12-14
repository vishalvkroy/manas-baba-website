"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { addPhoto, photosDone } from "../media-actions";
import { EventSelect, bigButton, hint, input, label } from "../fields";
import { useT } from "../LangProvider";

/** Shrinks a camera photo in the browser (longest side 1600 px, JPEG) so each upload is small. */
async function shrink(file: File) {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.85));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

/** Pick many photos at once; they go up one by one with a count, then the site rebuilds once. */
export function PhotoUploader({ events, kinds }: { events: { _id: string; titleHi: string }[]; kinds: { value: string; label: string }[] }) {
  const t = useT();
  const form = useRef<HTMLFormElement>(null);
  const router = useRouter();
  const [files, setFiles] = useState<File[]>([]);
  const [done, setDone] = useState<number | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  async function upload(e: React.FormEvent) {
    e.preventDefault();
    if (!files.length || !form.current) return;
    const base = new FormData(form.current);
    const errs: string[] = [];
    setErrors([]);
    for (let i = 0; i < files.length; i++) {
      setDone(i);
      const f = new FormData();
      for (const k of ["altHi", "kind", "event"]) f.set(k, String(base.get(k) ?? ""));
      f.set("image", await shrink(files[i]));
      const r = await addPhoto(f).catch(() => ({ error: t("इंटरनेट रुक गया।") }));
      if (r?.error) errs.push(`${files[i].name}: ${r.error}`);
    }
    if (errs.length < files.length) await photosDone();
    setDone(null);
    setErrors(errs);
    setFiles([]);
    form.current.reset();
    router.push(errs.length ? "/admin/photos" : "/admin/photos?ok=1");
    router.refresh();
  }

  const busy = done !== null;
  return (
    <form ref={form} onSubmit={upload} className="mt-5 space-y-5 rounded-2xl border border-line bg-card p-4 shadow-sm">
      <label className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-line bg-paper p-5 text-center hover:border-brand">
        <span aria-hidden className="text-3xl">📷</span>
        <span className="text-lg font-semibold">{files.length ? t("{n} फ़ोटो चुनी गईं").replace("{n}", String(files.length)) : t("फ़ोटो चुनें (एक साथ कई)")}</span>
        <span className="text-sm text-ink-soft">{t("गैलरी या कैमरे से")}</span>
        <input type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={busy}
          onChange={(e) => setFiles(Array.from(e.target.files ?? []).slice(0, 30))} />
      </label>
      {files.length > 0 && (
        <>
          <label className={label}>{t("फ़ोटो के बारे में एक पंक्ति")}<input name="altHi" maxLength={150} placeholder={t("जैसे: श्रीराम कथा, गया, दूसरा दिन")} className={input} />
            <span className={hint}>{t("सब चुनी गई फ़ोटो पर लगेगी। खाली = \"महाराज जी की कथा से\"")}</span></label>
          <label className={label}>{t("किस तरह की फ़ोटो?")}
            <select name="kind" defaultValue="katha" className={input}>{kinds.map((k) => <option key={k.value} value={k.value}>{t(k.label)}</option>)}</select>
          </label>
          <EventSelect events={events} t={t} />
          {busy && (
            <div role="status">
              <p className="font-semibold">{t("अपलोड हो रही है:")} {done + 1} / {files.length}</p>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-line"><div className="h-full bg-brand transition-all" style={{ width: `${((done + 1) / files.length) * 100}%` }} /></div>
            </div>
          )}
          <button disabled={busy} className={bigButton}>{busy ? t("कृपया रुकें…") : t("✓ {n} फ़ोटो जोड़ें").replace("{n}", String(files.length))}</button>
        </>
      )}
      {errors.length > 0 && <div role="alert" className="rounded-lg bg-red-50 p-4 font-semibold text-red-800">{t("⚠ ये फ़ोटो नहीं जुड़ पाईं:")}<ul className="mt-1 list-disc pl-5 font-normal">{errors.map((e) => <li key={e}>{e}</li>)}</ul></div>}
    </form>
  );
}
