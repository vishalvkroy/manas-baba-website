/**
 * Countries the booking form offers, with dialling codes. India first; then the countries where
 * Maharaj ji has given katha or where diaspora organisers search for katha (see seo/ and the
 * global SEO plan). "Other" lets anyone else type a full international number.
 */
import type { L10n } from "@/i18n/config";

export type Country = { code: string; dial: string; name: L10n };

export const countries: Country[] = [
  { code: "IN", dial: "91", name: { hi: "भारत", en: "India" } },
  { code: "GB", dial: "44", name: { hi: "यूनाइटेड किंगडम", en: "United Kingdom" } },
  { code: "US", dial: "1", name: { hi: "अमेरिका", en: "United States" } },
  { code: "CA", dial: "1", name: { hi: "कनाडा", en: "Canada" } },
  { code: "AU", dial: "61", name: { hi: "ऑस्ट्रेलिया", en: "Australia" } },
  { code: "NZ", dial: "64", name: { hi: "न्यूज़ीलैंड", en: "New Zealand" } },
  { code: "NL", dial: "31", name: { hi: "नीदरलैंड", en: "Netherlands" } },
  { code: "MU", dial: "230", name: { hi: "मॉरीशस", en: "Mauritius" } },
  { code: "SR", dial: "597", name: { hi: "सूरीनाम", en: "Suriname" } },
  { code: "FJ", dial: "679", name: { hi: "फ़िजी", en: "Fiji" } },
  { code: "TT", dial: "1", name: { hi: "त्रिनिदाद और टोबैगो", en: "Trinidad and Tobago" } },
  { code: "GY", dial: "592", name: { hi: "गयाना", en: "Guyana" } },
  { code: "AE", dial: "971", name: { hi: "संयुक्त अरब अमीरात", en: "United Arab Emirates" } },
  { code: "SG", dial: "65", name: { hi: "सिंगापुर", en: "Singapore" } },
  { code: "KE", dial: "254", name: { hi: "केन्या", en: "Kenya" } },
  { code: "ZA", dial: "27", name: { hi: "दक्षिण अफ़्रीका", en: "South Africa" } },
  { code: "NP", dial: "977", name: { hi: "नेपाल", en: "Nepal" } },
  { code: "ID", dial: "62", name: { hi: "इंडोनेशिया", en: "Indonesia" } },
  { code: "VN", dial: "84", name: { hi: "वियतनाम", en: "Vietnam" } },
  { code: "ZZ", dial: "", name: { hi: "अन्य देश", en: "Other country" } },
];

export const countryOf = (code?: string | null) => countries.find((c) => c.code === code);

/**
 * Normalises a phone number for storage: India keeps the bare 10-digit mobile (as before);
 * every other country is stored in international form, "+<country code><number>".
 * Returns "" when the number is not valid.
 */
export function normalisePhone(raw: string, code: string): string {
  const digits = raw.replace(/[^\d+]/g, "");
  if (code === "IN") {
    const d = digits.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    return /^[6-9]\d{9}$/.test(d) ? d : "";
  }
  const c = countryOf(code);
  let intl = digits.startsWith("+") ? digits.slice(1) : digits.replace(/^00/, "");
  if (c?.dial && !digits.startsWith("+") && !digits.startsWith("00")) intl = c.dial + intl.replace(/^0+/, "");
  intl = intl.replace(/\D/g, "");
  return /^[1-9]\d{6,14}$/.test(intl) ? `+${intl}` : "";
}

/** "+44 7700900123" for display, tel: and WhatsApp links; Indian numbers get +91. */
export const intlPhone = (phone: string) => (phone.startsWith("+") ? phone : `+91${phone}`);
