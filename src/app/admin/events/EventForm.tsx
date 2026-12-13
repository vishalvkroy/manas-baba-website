"use client";

import { useActionState, useState } from "react";
import { saveEvent } from "./actions";
import type { AdminEvent } from "./data";
import { PhotoInput } from "../PhotoInput";

type Opt = { slug: string; hi: string; en: string; days?: number };
const input = "mt-1 w-full rounded-lg border border-line bg-card px-3 py-3 text-lg outline-none focus:border-brand focus:ring-2 focus:ring-brand/30";
const label = "block text-base font-semibold";
const hint = "mt-1 block text-sm font-normal text-ink-soft";
const addDays = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const hiDate = (d: string) => (d ? new Date(`${d}T00:00:00+05:30`).toLocaleDateString("hi-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }) : "");

/** Add / edit a katha event. Big touch targets, Hindi labels, a live preview of the website card. */
export function EventForm({ e, kathas, states }: { e?: AdminEvent; kathas: Opt[]; states: Opt[] }) {
  const [state, action, pending] = useActionState(saveEvent, null);
  const [katha, setKatha] = useState(e?.katha ?? "");
  const [start, setStart] = useState(e?.start ?? "");
  const [end, setEnd] = useState(e?.end ?? "");
  const [city, setCity] = useState(e?.cityHi ?? "");
  const [venue, setVenue] = useState(e?.venueHi ?? "");
  const [title, setTitle] = useState(e?.titleHi ?? "");
  const [poster, setPoster] = useState<string | undefined>(e?.posterUrl ? `${e.posterUrl}?w=400&auto=format` : undefined);
  const k = kathas.find((x) => x.slug === katha);
  const autoTitle = k && city ? `${k.hi}, ${city}` : "";

  const pickKatha = (slug: string) => {
    setKatha(slug);
    const days = kathas.find((x) => x.slug === slug)?.days;
    if (start && days && !end) setEnd(addDays(start, days - 1));
  };
  const pickStart = (v: string) => {
    setStart(v);
    if (v && k?.days && (!end || end < v)) setEnd(addDays(v, k.days - 1));
  };

  return (
    <form action={action} className="mt-5 grid gap-6 lg:grid-cols-[1fr_18rem] lg:items-start">
      <div className="space-y-6">
        {e && <input type="hidden" name="id" value={e._id} />}

        <fieldset>
          <legend className={label}>1. कौन सी कथा है? *</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {kathas.map((x) => (
              <label key={x.slug} className={`cursor-pointer rounded-xl border-2 p-3 text-center text-lg font-semibold ${katha === x.slug ? "border-brand bg-brand/10 text-accent" : "border-line bg-card"}`}>
                <input type="radio" name="katha" value={x.slug} checked={katha === x.slug} onChange={() => pickKatha(x.slug)} className="sr-only" required />
                {x.hi}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className={`${label} mb-2`}>2. कब है?</legend>
          <label className={label}>पहला दिन *<input type="date" name="start" required value={start} onChange={(ev) => pickStart(ev.target.value)} className={input} /></label>
          <label className={label}>अंतिम दिन *<input type="date" name="end" required min={start || undefined} value={end} onChange={(ev) => setEnd(ev.target.value)} className={input} /></label>
          <label className={label}>कथा किस समय शुरू होती है?<input type="time" name="startTime" defaultValue={e?.startTime ?? "15:00"} className={input} />
            <span className={hint}>लाइव पट्टी और उलटी गिनती इसी समय से चलती है।</span></label>
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className={`${label} mb-2`}>3. कहाँ है?</legend>
          <label className={label}>राज्य *
            <select name="state" required defaultValue={e?.state ?? ""} className={input}>
              <option value="" disabled>राज्य चुनें</option>
              {states.map((x) => <option key={x.slug} value={x.slug}>{x.hi}</option>)}
            </select>
          </label>
          <label className={label}>शहर या गाँव *<input name="cityHi" required maxLength={80} value={city} onChange={(ev) => setCity(ev.target.value)} placeholder="जैसे: औरंगाबाद" className={input} /></label>
          <label className={label}>कथा स्थल *<input name="venueHi" required maxLength={120} value={venue} onChange={(ev) => setVenue(ev.target.value)} placeholder="जैसे: गांधी मैदान, स्टेशन रोड" className={input} /></label>
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className={`${label} mb-2`}>4. पोस्टर (वैकल्पिक)</legend>
          <PhotoInput name="poster" onPreview={setPoster} />
          {e?.posterUrl && <label className="flex items-center gap-2 text-base"><input type="checkbox" name="removePoster" className="h-5 w-5" /> पुराना पोस्टर हटाएँ</label>}
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className={`${label} mb-2`}>5. और जानकारी (वैकल्पिक)</legend>
          <label className={label}>आयोजक / समिति<input name="organiserHi" maxLength={100} defaultValue={e?.organiserHi} className={input} /></label>
          <label className={label}>आयोजक का मोबाइल<input name="contact" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} defaultValue={e?.contact} placeholder="10 अंक" className={input} /></label>
          <label className={label}>YouTube लाइव लिंक<input name="liveUrl" type="url" inputMode="url" defaultValue={e?.liveUrl} placeholder="https://youtube.com/live/…" className={input} />
            <span className={hint}>कथा के दिनों में तय समय पर वेबसाइट पर लाल &quot;लाइव&quot; पट्टी अपने आप दिखेगी।</span></label>
          <label className={label}>संक्षिप्त जानकारी<textarea name="summaryHi" rows={3} maxLength={600} defaultValue={e?.summaryHi} className={input} /></label>
          <label className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 text-lg font-semibold">
            <input type="checkbox" name="featured" defaultChecked={e?.featured} className="h-6 w-6" /> होम पेज पर बड़ा दिखाएँ
          </label>
          <label className={label}>शीर्षक<input name="titleHi" maxLength={120} value={title} onChange={(ev) => setTitle(ev.target.value)} placeholder={autoTitle || "अपने आप बनेगा"} className={input} />
            <span className={hint}>खाली छोड़ें तो अपने आप बनेगा: {autoTitle || "कथा, शहर"}</span></label>
        </fieldset>

        <details className="rounded-xl border border-line bg-card p-4">
          <summary className="cursor-pointer text-base font-semibold">English (वैकल्पिक: अंग्रेज़ी पेज के लिए)</summary>
          <div className="mt-3 grid gap-4">
            <label className={label}>City in English<input name="cityEn" maxLength={80} defaultValue={e?.cityEn} placeholder="e.g. Aurangabad" className={input} /></label>
            <label className={label}>Venue in English<input name="venueEn" maxLength={120} defaultValue={e?.venueEn} className={input} /></label>
            <label className={label}>Title in English<input name="titleEn" maxLength={120} defaultValue={e?.titleEn} placeholder="Leave empty to build it automatically" className={input} /></label>
            <label className={label}>Short description<textarea name="summaryEn" rows={3} maxLength={600} defaultValue={e?.summaryEn} className={input} /></label>
          </div>
        </details>

      </div>

      <aside className="lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1" aria-label="वेबसाइट पर ऐसा दिखेगा">
        <p className="text-sm font-semibold text-ink-soft">वेबसाइट पर ऐसा दिखेगा</p>
        <div className="mt-2 overflow-hidden rounded-xl border border-line bg-card shadow-sm">
          {poster
            // eslint-disable-next-line @next/next/no-img-element -- local preview of the chosen file
            ? <img src={poster} alt="" className="aspect-[4/5] w-full object-cover" />
            : <div className="flex aspect-[4/5] items-center justify-center bg-accent text-5xl">🪔</div>}
          <div className="p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-ink">{k?.hi ?? "कथा"}</p>
            <p className="mt-1 text-lg font-semibold text-accent">{title || autoTitle || "शीर्षक"}</p>
            <p className="mt-1 text-sm text-ink-soft">📅 {start ? `${hiDate(start)}${end && end !== start ? ` – ${hiDate(end)}` : ""}` : "तिथि"}</p>
            <p className="text-sm text-ink-soft">📍 {[venue, city].filter(Boolean).join(", ") || "स्थान"}</p>
          </div>
        </div>
      </aside>
      <div className="space-y-4 lg:col-start-1">
        {state?.error && <p role="alert" className="rounded-lg bg-red-50 p-4 text-lg font-semibold text-red-800">⚠ {state.error}</p>}
        <button disabled={pending} className="w-full rounded-xl bg-brand px-5 py-4 text-lg font-semibold text-brand-ink shadow-sm disabled:opacity-60">
          {pending ? "सहेजा जा रहा है…" : e ? "✓ बदलाव सहेजें" : "✓ कार्यक्रम सहेजें"}
        </button>
      </div>
    </form>
  );
}
