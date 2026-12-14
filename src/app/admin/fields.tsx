/* Form styles and fields shared by server pages and client forms in the admin panel. */

import type { T } from "./i18n";

export const input = "mt-1 w-full rounded-lg border border-line bg-card px-3 py-3 text-lg outline-none focus:border-brand focus:ring-2 focus:ring-brand/30";
export const label = "block text-base font-semibold";
export const hint = "mt-1 block text-sm font-normal text-ink-soft";
export const bigButton = "w-full rounded-xl bg-brand px-5 py-4 text-lg font-semibold text-brand-ink shadow-sm active:scale-[.99] disabled:opacity-60";

/** Event picker shared by the media forms. */
export function EventSelect({ events, value, t }: { events: { _id: string; titleHi: string }[]; value?: string; t: T }) {
  return (
    <label className={label}>{t("किस कथा का? (वैकल्पिक)")}
      <select name="event" defaultValue={value ?? ""} className={input}>
        <option value="">{t("कोई नहीं")}</option>
        {events.map((e) => <option key={e._id} value={e._id}>{e.titleHi}</option>)}
      </select>
      <span className={hint}>{t("चुनने पर यह उस कार्यक्रम के पेज पर भी दिखेगा।")}</span>
    </label>
  );
}
