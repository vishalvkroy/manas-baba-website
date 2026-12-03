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

/** "+916202721229" or "916202721229" → "+91 62027 21229". */
export const prettyPhone = (n: string) => n.replace(/^\+?91(\d{5})(\d{5})$/, "+91 $1 $2");

/** Every ISO date from start to end inclusive. */
export const daysBetween = (start: string, end: string): string[] => {
  const out: string[] = [];
  for (let t = d(start).getTime(), last = d(end).getTime(); t <= last; t += 864e5) out.push(new Date(t).toISOString().slice(0, 10));
  return out;
};

export const weekday = (iso: string, locale: Locale) => fmt(locale, { weekday: "short" }).format(d(iso));

/** "15:00" → "3:00 pm" / "दोपहर 3:00". */
export const clock = (hhmm: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(new Date(`1970-01-01T${hhmm}:00Z`));
