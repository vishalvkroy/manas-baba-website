"use client";

import { useActionState } from "react";
import { startLive } from "./actions";
import { useT } from "../LangProvider";

const input = "mt-1 w-full rounded-lg border border-line bg-card px-3 py-3 text-lg outline-none focus:border-brand focus:ring-2 focus:ring-brand/30";

export function LiveForm({ url }: { url: string }) {
  const t = useT();
  const [state, action, pending] = useActionState(startLive, null);
  return (
    <form action={action} className="mt-4 space-y-5">
      <label className="block text-base font-semibold">{t("YouTube लाइव लिंक *")}
        <input name="url" type="url" inputMode="url" required defaultValue={url} className={input} />
        <span className="mt-1 block text-sm font-normal text-ink-soft">{t("चैनल का लिंक जिसके अंत में /live हो, या उस दिन के लाइव वीडियो का लिंक।")}</span>
      </label>
      <label className="block text-base font-semibold">{t("पट्टी पर क्या लिखें? (वैकल्पिक)")}
        <input name="title" maxLength={100} placeholder={t("जैसे: श्रीराम कथा, औरंगाबाद (दिन 3)")} className={input} />
      </label>
      <fieldset>
        <legend className="text-base font-semibold">{t("कितनी देर लाइव रहेंगे?")}</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {[2, 3, 4, 6, 8, 1].map((h) => (
            <label key={h} className="cursor-pointer rounded-xl border-2 border-line bg-card p-3 text-center text-lg font-semibold has-[:checked]:border-red-700 has-[:checked]:bg-red-50">
              <input type="radio" name="hours" value={h} defaultChecked={h === 4} className="sr-only" />{h} {t("घंटे")}
            </label>
          ))}
        </div>
        <p className="mt-1 text-sm text-ink-soft">{t("इतने समय बाद पट्टी अपने आप हट जाएगी।")}</p>
      </fieldset>
      {state?.error && <p role="alert" className="rounded-lg bg-red-50 p-4 text-lg font-semibold text-red-800">⚠ {state.error}</p>}
      <button disabled={pending} className="w-full rounded-xl bg-red-700 px-5 py-4 text-lg font-semibold text-white shadow-sm disabled:opacity-60">
        {pending ? t("चालू हो रहा है…") : t("🔴 लाइव पट्टी चालू करें")}
      </button>
    </form>
  );
}
