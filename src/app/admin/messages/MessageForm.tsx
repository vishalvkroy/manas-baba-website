"use client";

import { useActionState, useState } from "react";
import { saveMessage } from "../media-actions";
import type { AdminMessage } from "../media-data";
import { PhotoInput } from "../PhotoInput";
import { EventSelect, bigButton, hint, input, label } from "../fields";
import { useT } from "../LangProvider";

const day = (iso?: string) => (iso ? new Date(Date.parse(iso) + 5.5 * 36e5).toISOString().slice(0, 10) : "");

/** Sends the video to /admin/upload with a progress bar; the form then carries only the asset id. */
function VideoUpload({ had, onDone }: { had: boolean; onDone: (id: string) => void }) {
  const t = useT();
  const [pct, setPct] = useState<number | null>(null);
  const [msg, setMsg] = useState(had ? t("पहले वाला वीडियो लगा है") : "");
  const [err, setErr] = useState("");
  function send(file: File) {
    setErr("");
    if (file.size > 50 * 1024 * 1024) return setErr(t("वीडियो 50 MB से बड़ा है। लंबे वीडियो YouTube पर डालकर लिंक लगाएँ।"));
    const x = new XMLHttpRequest();
    x.open("POST", "/admin/upload");
    x.setRequestHeader("content-type", file.type || "video/mp4");
    x.setRequestHeader("x-filename", encodeURIComponent(file.name));
    x.upload.onprogress = (e) => e.lengthComputable && setPct(Math.round((e.loaded / e.total) * 100));
    x.onload = () => {
      const r = (() => { try { return JSON.parse(x.responseText) as { id?: string; error?: string }; } catch { return {}; } })();
      setPct(null);
      if (r.id) { onDone(r.id); setMsg(`✓ ${file.name} ${t("अपलोड हो गया")}`); } else setErr(r.error ?? t("वीडियो अपलोड नहीं हो पाया।"));
    };
    x.onerror = () => { setPct(null); setErr(t("इंटरनेट रुक गया। फिर से वीडियो चुनें।")); };
    setPct(0);
    x.send(file);
  }
  return (
    <div>
      <label className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-line bg-card p-5 text-center hover:border-brand">
        <span aria-hidden className="text-3xl">🎥</span>
        <span className="text-lg font-semibold">{pct !== null ? `${t("अपलोड हो रहा है…")} ${pct}%` : t(msg ? "दूसरा वीडियो चुनें" : "वीडियो चुनें")}</span>
        <span className="text-sm text-ink-soft">{msg || t("फ़ोन से, 50 MB तक (लगभग 2 मिनट)")}</span>
        <input type="file" accept="video/mp4,video/quicktime,video/webm" className="sr-only" disabled={pct !== null}
          onChange={(e) => { const f = e.target.files?.[0]; if (f) send(f); }} />
      </label>
      {pct !== null && <div className="mt-2 h-3 overflow-hidden rounded-full bg-line"><div className="h-full bg-brand transition-all" style={{ width: `${pct}%` }} /></div>}
      {err && <p role="alert" className="mt-2 font-semibold text-red-800">⚠ {err}</p>}
    </div>
  );
}

export function MessageForm({ m, events }: { m?: AdminMessage; events: { _id: string; titleHi: string }[] }) {
  const t = useT();
  const [state, action, pending] = useActionState(saveMessage, null);
  const [video, setVideo] = useState("");
  const [cover, setCover] = useState<string | undefined>(m?.coverUrl ? `${m.coverUrl}?w=600&auto=format` : undefined);
  const [pin, setPin] = useState(m?.pinHome ?? true);
  return (
    <form action={action} className="mt-5 space-y-6">
      {m && <input type="hidden" name="id" value={m._id} />}
      <input type="hidden" name="video" value={video} />
      {m?.videoId && !video && <input type="hidden" name="keepVideo" value="1" />}
      <label className={label}>{t("शीर्षक *")}<input name="titleHi" required maxLength={120} defaultValue={m?.titleHi} placeholder={t("जैसे: नववर्ष पर महाराज जी का संदेश")} className={input} /></label>

      <fieldset className="space-y-3">
        <legend className={label}>{t("वीडियो")}</legend>
        <VideoUpload had={Boolean(m?.videoId)} onDone={setVideo} />
        <label className={label}>{t("या YouTube लिंक")}<input name="youtubeUrl" inputMode="url" defaultValue={m?.youtubeUrl} placeholder="https://youtu.be/…" className={input} /><span className={hint}>{t("वीडियो अपलोड न किया हो, तब यह दिखेगा।")}</span></label>
      </fieldset>

      <label className={label}>{t("संदेश के शब्द (वैकल्पिक)")}<textarea name="textHi" rows={4} maxLength={2000} defaultValue={m?.textHi} className={input} /><span className={hint}>{t("वीडियो न हो तो सिर्फ़ यही संदेश दिखेगा।")}</span></label>

      <fieldset className="space-y-3">
        <legend className={label}>{t("कवर फ़ोटो (वैकल्पिक)")}</legend>
        <PhotoInput name="cover" onPreview={setCover} />
        {/* eslint-disable-next-line @next/next/no-img-element -- local preview */}
        {cover && <img src={cover} alt="" className="max-h-48 rounded-lg" />}
        {m?.coverUrl && <label className="flex items-center gap-2"><input type="checkbox" name="removeCover" className="h-5 w-5" /> {t("पुरानी कवर फ़ोटो हटाएँ")}</label>}
      </fieldset>

      <EventSelect events={events} value={m?.eventId} t={t} />

      <label className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 text-lg font-semibold">
        <input type="checkbox" name="pinHome" checked={pin} onChange={(e) => setPin(e.target.checked)} className="h-6 w-6" /> {t("होम पेज पर दिखाएँ")}
      </label>
      {pin && <label className={label}>{t("होम पेज पर कब तक")}<input type="date" name="until" defaultValue={day(m?.showUntil)} className={input} /><span className={hint}>{t("खाली = जब तक नया संदेश न आए")}</span></label>}

      <details className="rounded-xl border border-line bg-card p-4">
        <summary className="cursor-pointer font-semibold">English (optional)</summary>
        <div className="mt-3 space-y-4">
          <label className={label}>Heading<input name="titleEn" maxLength={120} defaultValue={m?.titleEn} className={input} /></label>
          <label className={label}>Message<textarea name="textEn" rows={3} maxLength={2000} defaultValue={m?.textEn} className={input} /></label>
        </div>
      </details>

      {state?.error && <p role="alert" className="rounded-lg bg-red-50 p-4 text-lg font-semibold text-red-800">⚠ {state.error}</p>}
      <button disabled={pending} className={bigButton}>{pending ? t("सहेजा जा रहा है…") : t("✓ संदेश सहेजें")}</button>
    </form>
  );
}
