import type { Locale } from "@/i18n/config";

const fmt = (locale: Locale, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { timeZone: "UTC", ...opts });

const d = (iso: string) => new Date(`${iso}T00:00:00Z`);

/** "14–20 दिसंबर 2026" or "28 Dec 2026 – 3 Jan 2027". */
export function dateRange(start: string, end: string, locale: Locale): string {
  const full = fmt(locale, { day: "numeric", month: "long", year: "numeric" });
  if (start === end) return full.format(d(start));
  if (start.slice(0, 7) === end.slice(0, 7)) {
    return `${fmt(locale, { day: "numeric" }).format(d(start))}–${full.format(d(end))}`;
  }
  return `${fmt(locale, { day: "numeric", month: "short" }).format(d(start))} – ${full.format(d(end))}`;
}

export const dayMonth = (iso: string, locale: Locale) => {
  const date = d(iso);
  return {
    day: fmt(locale, { day: "numeric" }).format(date),
    month: fmt(locale, { month: "short" }).format(date),
  };
};
