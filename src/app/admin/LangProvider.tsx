"use client";

import { createContext, useContext } from "react";
import { useRouter } from "next/navigation";
import { LANG_COOKIE, translator, type T } from "./i18n";

const Ctx = createContext<T>(translator(false));
export const useT = () => useContext(Ctx);

export function LangProvider({ en, children }: { en: boolean; children: React.ReactNode }) {
  return <Ctx.Provider value={translator(en)}>{children}</Ctx.Provider>;
}

/** हिंदी / English switch; the choice is kept for a year on this device. */
export function LangToggle() {
  const t = useT();
  const router = useRouter();
  const next = t.en ? "hi" : "en";
  return (
    <button type="button" lang={next} className="rounded-full border border-line px-3 py-1 text-sm font-semibold text-ink-soft hover:border-brand"
      onClick={() => { document.cookie = `${LANG_COOKIE}=${next}; path=/admin; max-age=31536000; samesite=strict`; router.refresh(); }}>
      {t.en ? "हिंदी" : "English"}
    </button>
  );
}
