import QRCode from "qrcode";
import type { Locale } from "@/i18n/config";
import { CopyButton } from "./CopyButton";

const AMOUNTS = [101, 501, 1100, 2100] as const;
const VALID_UPI = /^[\w.-]{2,256}@[a-zA-Z][a-zA-Z0-9]{2,64}$/;

const copy = {
  hi: { scan: "किसी भी UPI ऐप से स्कैन करें", choose: "राशि चुनें", any: "अपनी राशि", pay: "UPI ऐप में भुगतान करें", payAny: "UPI ऐप खोलें", upi: "UPI आईडी", copy: "कॉपी करें", copied: "कॉपी हो गया", note: "गौ सेवा दान", apps: "PhonePe • Google Pay • Paytm • BHIM" },
  en: { scan: "Scan with any UPI app", choose: "Choose an amount", any: "Any amount", pay: "Pay in your UPI app", payAny: "Open UPI app", upi: "UPI ID", copy: "Copy", copied: "Copied", note: "Gau Seva Daan", apps: "PhonePe • Google Pay • Paytm • BHIM" },
} as const;

const rupees = (n: number, locale: Locale) => `₹${n.toLocaleString(locale === "hi" ? "hi-IN" : "en-IN")}`;

/**
 * Scan-to-pay UPI card. One QR per amount is drawn on the server as inline SVG and the amount
 * chips are radio buttons, so switching amounts needs no JavaScript. On phones a button opens
 * the UPI app directly with the amount filled in.
 */
export async function UpiDonate({ upi, name, locale, id, compact = false }: {
  upi: string; name?: string; locale: Locale; id: string;
  /** Single column for narrow sidebars. */
  compact?: boolean;
}) {
  if (!VALID_UPI.test(upi)) return null;
  const c = copy[locale];
  const base = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(name ?? "Manas Ji Maharaj Seva")}&cu=INR&tn=${encodeURIComponent(copy.en.note)}`;
  const options = [...AMOUNTS.map((a) => ({ key: String(a), label: rupees(a, locale), uri: `${base}&am=${a}.00` })), { key: "any", label: c.any, uri: base }];
  const qrs = await Promise.all(options.map((o) =>
    QRCode.toString(o.uri, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#2a0a06", light: "#ffffff" } }),
  ));
  // Show only the QR and app button for the checked amount. Ids are scoped by `id` so two cards can share a page.
  const css = options.map((o) => `#${id}:has(#${id}-${o.key}:checked) .${id}-${o.key}{display:block}`).join("");

  return (
    <div id={id} className={`mx-auto max-w-2xl rounded-3xl border border-gold/40 bg-white text-left text-[#2a0a06] ${compact ? "p-4" : "p-5 shadow-2xl sm:p-7"}`}>
      <style>{`#${id} .upi-opt{display:none}${css}`}</style>
      <div className={`grid items-center gap-6 ${compact ? "" : "sm:grid-cols-[13rem_1fr]"}`}>
        {/* On touch phones the app button matters most, so the QR moves below the amounts. */}
        <div className="text-center pointer-coarse:order-last">
          {options.map((o, i) => (
            <div key={o.key} className={`upi-opt ${id}-${o.key}`}>
              <div className="mx-auto w-52 rounded-2xl border border-gold/40 p-2 [&>svg]:h-auto [&>svg]:w-full" role="img" aria-label={`${c.scan}: ${o.label}`} dangerouslySetInnerHTML={{ __html: qrs[i] }} />
            </div>
          ))}
          <p className="mt-2 text-sm font-semibold">{c.scan}</p>
          <p className="text-xs text-[#6b4a3a]">{c.apps}</p>
        </div>

        <div>
          <fieldset>
            <legend className="font-semibold">{c.choose}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {options.map((o) => (
                <label key={o.key} className="cursor-pointer">
                  <input type="radio" name={`${id}-amount`} id={`${id}-${o.key}`} defaultChecked={o.key === "501"} className="peer sr-only" />
                  <span className="block rounded-full border-[1.5px] border-[#c2410c]/40 px-4 py-2 font-semibold transition-colors peer-checked:border-[#c2410c] peer-checked:bg-[#c2410c] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#c2410c]/50">
                    {o.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {options.map((o) => (
            <div key={o.key} className={`upi-opt ${id}-${o.key}`}>
              <a href={o.uri} className="mt-5 hidden rounded-full bg-[#c2410c] px-5 py-3 text-center font-semibold text-white pointer-coarse:block">
                {o.key === "any" ? c.payAny : `${c.pay}: ${o.label}`} →
              </a>
            </div>
          ))}

          <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl bg-[#fbf3e6] px-4 py-3">
            <span className="text-sm text-[#6b4a3a]">{c.upi}</span>
            <strong className="select-all break-all">{upi}</strong>
            <span className="ml-auto"><CopyButton text={upi} label={c.copy} done={c.copied} /></span>
          </div>
        </div>
      </div>
    </div>
  );
}
