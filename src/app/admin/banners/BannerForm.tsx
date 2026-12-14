"use client";

import { useActionState, useState } from "react";
import { saveBanner } from "./actions";
import type { AdminBanner } from "./data";
import { PhotoInput } from "../PhotoInput";
import { useT } from "../LangProvider";

const input = "mt-1 w-full rounded-lg border border-line bg-card px-3 py-3 text-lg outline-none focus:border-brand focus:ring-2 focus:ring-brand/30";
const label = "block text-base font-semibold";
const hint = "mt-1 block text-sm font-normal text-ink-soft";
const day = (iso?: string) => (iso ? new Date(Date.parse(iso) + 5.5 * 36e5).toISOString().slice(0, 10) : "");

export function BannerForm({ b, events, places }: { b?: AdminBanner; events: { _id: string; titleHi: string }[]; places: { value: string; label: string }[] }) {
  const t = useT();
  const [state, action, pending] = useActionState(saveBanner, null);
  const [title, setTitle] = useState(b?.titleHi ?? "");
  const [text, setText] = useState(b?.textHi ?? "");
  const [image, setImage] = useState<string | undefined>(b?.imageUrl ? `${b.imageUrl}?w=600&auto=format` : undefined);
  return (
    <form action={action} className="mt-5 space-y-6">
      {b && <input type="hidden" name="id" value={b._id} />}
      <label className={label}>{t("शीर्षक *")}<input name="titleHi" required maxLength={90} value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t("जैसे: श्रीराम कथा, औरंगाबाद में 10 जनवरी से")} className={input} /></label>
      <label className={label}>{t("एक पंक्ति और (वैकल्पिक)")}<input name="textHi" maxLength={160} value={text} onChange={(e) => setText(e.target.value)} placeholder={t("जैसे: आप सभी सादर आमंत्रित हैं")} className={input} /></label>

      <fieldset>
        <legend className={label}>{t("कहाँ दिखाएँ? *")}</legend>
        <div className="mt-2 space-y-2">
          {places.map((p) => (
            <label key={p.value} className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 text-lg">
              <input type="checkbox" name="placement" value={p.value} defaultChecked={b ? b.placement?.includes(p.value) : p.value === "home"} className="h-6 w-6" /> {t(p.label)}
            </label>
          ))}
        </div>
        <span className={hint}>{t("बड़े बैनर में फ़ोटो चाहिए; पतली पट्टी में सिर्फ़ शीर्षक दिखता है।")}</span>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className={label}>{t("फ़ोटो या पोस्टर")}</legend>
        <PhotoInput name="image" onPreview={setImage} />
        {b?.imageUrl && <label className="flex items-center gap-2"><input type="checkbox" name="removeImage" className="h-5 w-5" /> {t("पुरानी फ़ोटो हटाएँ")}</label>}
      </fieldset>

      <label className={label}>{t("किस कार्यक्रम के बारे में? (वैकल्पिक)")}
        <select name="event" defaultValue={b?.eventId ?? ""} className={input}>
          <option value="">{t("कोई नहीं")}</option>
          {events.map((e) => <option key={e._id} value={e._id}>{e.titleHi}</option>)}
        </select>
        <span className={hint}>{t("चुनने पर बैनर में तिथि, स्थान और कॉल बटन अपने आप आ जाते हैं।")}</span>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>{t("कब से दिखाएँ")}<input type="date" name="from" defaultValue={day(b?.showFrom)} className={input} /><span className={hint}>{t("खाली = अभी से")}</span></label>
        <label className={label}>{t("कब तक दिखाएँ")}<input type="date" name="until" defaultValue={day(b?.showUntil)} className={input} /><span className={hint}>{t("खाली = जब तक बंद न करें")}</span></label>
      </div>

      <details className="rounded-xl border border-line bg-card p-4">
        <summary className="cursor-pointer font-semibold">{t("और विकल्प")}</summary>
        <div className="mt-3 space-y-4">
          <label className={label}>{t("लिंक (कार्यक्रम न चुना हो तब)")}<input name="link" defaultValue={b?.link} placeholder={t("https://… या tel:+91…")} className={input} /></label>
          <label className={label}>Heading in English<input name="titleEn" maxLength={90} defaultValue={b?.titleEn} className={input} /></label>
          <label className={label}>Line in English<input name="textEn" maxLength={160} defaultValue={b?.textEn} className={input} /></label>
        </div>
      </details>

      <label className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 text-lg font-semibold">
        <input type="checkbox" name="active" defaultChecked={b?.active ?? true} className="h-6 w-6" /> {t("बैनर चालू रखें")}
      </label>

      <div aria-label={t("ऐसा दिखेगा")}>
        <p className="text-sm font-semibold text-ink-soft">{t("ऐसा दिखेगा")}</p>
        <div className="mt-2 overflow-hidden rounded-xl bg-accent text-paper shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element -- local preview */}
          {image && <img src={image} alt="" className="max-h-64 w-full object-cover" />}
          <div className="p-4">
            <p className="text-lg font-semibold">{title || t("शीर्षक")}</p>
            {text && <p className="mt-1 opacity-90">{text}</p>}
          </div>
        </div>
      </div>

      {state?.error && <p role="alert" className="rounded-lg bg-red-50 p-4 text-lg font-semibold text-red-800">⚠ {state.error}</p>}
      <button disabled={pending} className="w-full rounded-xl bg-brand px-5 py-4 text-lg font-semibold text-brand-ink shadow-sm disabled:opacity-60">
        {pending ? t("सहेजा जा रहा है…") : t("✓ बैनर सहेजें")}
      </button>
    </form>
  );
}
