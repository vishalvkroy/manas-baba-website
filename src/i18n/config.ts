export const locales = ["hi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "hi";

export const isLocale = (v: string | undefined): v is Locale => (locales as readonly (string | undefined)[]).includes(v);

/** Public URL path for a locale. Hindi lives at the root, English under /en. */
export const localePath = (locale: Locale, path = "/"): string => {
  const clean = path === "/" ? "" : path;
  return locale === defaultLocale ? clean || "/" : `/en${clean}`;
};

/** A field that holds both languages. English is optional and falls back to Hindi. */
export type L10n = { hi: string; en?: string };
export const t = (v: L10n, locale: Locale): string => (locale === "en" && v.en) || v.hi;
