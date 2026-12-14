"use client";

import { useActionState } from "react";
import { saveVideo } from "../media-actions";
import type { AdminVideo } from "../media-data";
import { EventSelect, bigButton, hint, input, label } from "../fields";

type Opt = { value: string; label: string };

export function VideoForm({ v, events, kinds, kathas }: { v?: AdminVideo; events: { _id: string; titleHi: string }[]; kinds: Opt[]; kathas: Opt[] }) {
  const [state, action, pending] = useActionState(saveVideo, null);
  return (
    <form action={action} className="mt-5 space-y-6">
      {v && <input type="hidden" name="id" value={v._id} />}
      <label className={label}>YouTube लिंक *<input name="youtubeUrl" required inputMode="url" defaultValue={v?.youtubeUrl} placeholder="https://youtu.be/…" className={input} />
        <span className={hint}>YouTube ऐप में वीडियो खोलें → Share → Copy link, फिर यहाँ लगाएँ।</span></label>
      <label className={label}>वीडियो का नाम<input name="titleHi" maxLength={150} defaultValue={v?.titleHi} className={input} />
        <span className={hint}>खाली छोड़ें तो YouTube वाला नाम अपने आप आ जाएगा।</span></label>
      <fieldset>
        <legend className={label}>किस तरह का वीडियो?</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {kinds.map((k) => (
            <label key={k.value} className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 text-lg">
              <input type="radio" name="kind" value={k.value} defaultChecked={(v?.kind ?? "katha") === k.value} className="h-6 w-6" /> {k.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={label}>कौन सी कथा? (वैकल्पिक)
        <select name="katha" defaultValue={v?.katha ?? ""} className={input}>
          <option value="">कोई नहीं</option>
          {kathas.map((k) => <option key={k.value} value={k.value}>{k.label}</option>)}
        </select>
      </label>
      <EventSelect events={events} value={v?.eventId} />
      <details className="rounded-xl border border-line bg-card p-4">
        <summary className="cursor-pointer font-semibold">English (optional)</summary>
        <label className={`${label} mt-3`}>Title<input name="titleEn" maxLength={150} defaultValue={v?.titleEn} className={input} /></label>
      </details>
      {state?.error && <p role="alert" className="rounded-lg bg-red-50 p-4 text-lg font-semibold text-red-800">⚠ {state.error}</p>}
      <button disabled={pending} className={bigButton}>{pending ? "सहेजा जा रहा है…" : "✓ वीडियो सहेजें"}</button>
    </form>
  );
}
