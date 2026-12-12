"use client";

import Script from "next/script";
import { useActionState, useEffect, useState } from "react";
import { countries } from "@/content/countries";
import { submitBooking, type BookingState } from "@/lib/booking";
import type { Dictionary } from "@/i18n/dictionary";

type Option = { value: string; label: string };
type Key = keyof NonNullable<BookingState["errors"]>;

/** Public Turnstile key. Without it the widget is simply not shown (and the server skips the check). */
const TURNSTILE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
declare global { interface Window { turnstile?: { reset: () => void } } }

export function BookingForm({ f, kathas, states, whatsapp, defaultKatha, defaultCountry = "IN", locale }: {
  f: Dictionary["form"]; kathas: Option[]; states: Option[]; whatsapp: string; defaultKatha?: string; defaultCountry?: string; locale: string;
}) {
  // Organisers abroad skip the Indian state and give an international number.
  const [country, setCountry] = useState(defaultCountry);
  const dial = countries.find((c) => c.code === country)?.dial;
  const india = country === "IN";
  const [state, action, pending] = useActionState<BookingState, FormData>(submitBooking, { ok: false });
  // A Turnstile token works once, so a fresh one is needed after every attempt that comes back.
  useEffect(() => { if (!state.ok) window.turnstile?.reset(); }, [state]);

  const err = (k: Key) => state.errors?.[k];
  const text = { phone: india ? f.errPhone : f.errPhoneIntl, email: f.errEmail, date: f.errDate, required: f.errRequired };
  const msg = (k: Key) => err(k) && <span id={`${k}-err`} className="err">{text[err(k)!]}</span>;
  const aria = (k: Key) => (err(k) ? { "aria-invalid": true as const, "aria-describedby": `${k}-err` } : {});
  const wa = <a href={`https://wa.me/${whatsapp}`} rel="noopener" className="underline">WhatsApp</a>;

  // Once a highlighted field is corrected, drop its red state without waiting for the next submit.
  const clearError = (e: React.FormEvent<HTMLFormElement>) => {
    const el = e.target as HTMLInputElement;
    if (el.getAttribute("aria-invalid") !== "true") return;
    el.removeAttribute("aria-invalid");
    document.getElementById(`${el.name}-err`)?.remove();
  };

  if (state.ok) {
    return (
      <div role="status" className="folio bg-card p-8 text-center">
        <p className="font-display text-2xl text-accent">🙏 {state.duplicate ? f.duplicate : f.success}</p>
        <p className="mt-3 font-display text-4xl tracking-wider text-brand">{state.ref}</p>
        <p className="mt-2 text-sm text-ink-soft">{f.keep}</p>
        <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Katha booking ${state.ref}`)}`} rel="noopener" className="btn btn-primary mt-6">WhatsApp</a>
      </div>
    );
  }

  const legend = (n: number) => (
    <legend className="mb-4 flex w-full items-center gap-3 font-display text-xl text-accent">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold text-base text-gold-ink">{n + 1}</span>
      {f.sections[n]}
      <span className="h-px flex-1 bg-gold/40" aria-hidden />
    </legend>
  );
  const select = (id: string, label: string, options: readonly string[]) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} name={id} defaultValue="">
        <option value="">{f.select}</option>
        {options.map((v) => <option key={v}>{v}</option>)}
      </select>
    </div>
  );

  return (
    <form action={action} noValidate onInput={clearError} className="grid gap-8 rounded-2xl border border-line bg-card p-5 shadow-sm sm:p-8">
      <input type="hidden" name="locale" value={locale} />
      {state.errors && <p role="alert" className="err">{f.error}</p>}
      {state.failed && <p role="alert" className="err">{f.failed} {wa}</p>}
      {state.blocked && <p role="alert" className="err">{state.blocked === "rate" ? <>{f.rate} {wa}</> : f.captcha}</p>}

      <fieldset className="grid gap-5 sm:grid-cols-2">
        {legend(0)}
        <div className="field sm:col-span-2">
          <label htmlFor="katha">{f.kathaType} *</label>
          <select id="katha" name="katha" required defaultValue={defaultKatha ?? ""} {...aria("katha")}>
            <option value="" disabled>{f.select}</option>
            {kathas.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {msg("katha")}
        </div>
        <div className="field">
          <label htmlFor="date1">{f.date1} *</label>
          <input id="date1" name="date1" type="date" required {...aria("date1")} />
          {msg("date1")}
        </div>
        <div className="field">
          <label htmlFor="date2">{f.date2}</label>
          <input id="date2" name="date2" type="date" />
        </div>
        <div className="field">
          <label htmlFor="days">{f.days}</label>
          <input id="days" name="days" type="number" inputMode="numeric" min={1} max={30} placeholder={f.daysHint} />
        </div>
        <div className="field">
          <label htmlFor="audience">{f.audience}</label>
          <select id="audience" name="audience" defaultValue="">
            <option value="">{f.select}</option>
            {f.audiences.map((v) => <option key={v}>{v}</option>)}
          </select>
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        {legend(1)}
        <div className="field">
          <label htmlFor="country">{f.country} *</label>
          <select id="country" name="country" required value={country} onChange={(e) => setCountry(e.target.value)} {...aria("country")}>
            <option value="" disabled>{f.select}</option>
            {countries.map((c) => <option key={c.code} value={c.code}>{locale === "en" ? c.name.en : c.name.hi}</option>)}
          </select>
          {msg("country")}
        </div>
        {india && (
          <div className="field">
            <label htmlFor="state">{f.state} *</label>
            <select id="state" name="state" required defaultValue="" {...aria("state")}>
              <option value="" disabled>{f.select}</option>
              {states.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            {msg("state")}
          </div>
        )}
        <div className="field">
          <label htmlFor="city">{f.city} *</label>
          <input id="city" name="city" required autoComplete="address-level2" {...aria("city")} />
          {msg("city")}
        </div>
        <div className="field sm:col-span-2">
          <label htmlFor="venue">{f.venueType}</label>
          <select id="venue" name="venue" defaultValue="">
            <option value="">{f.select}</option>
            {f.venues.map((v) => <option key={v}>{v}</option>)}
          </select>
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        {legend(2)}
        <div className="field">
          <label htmlFor="name">{f.name} *</label>
          <input id="name" name="name" required autoComplete="name" {...aria("name")} />
          {msg("name")}
        </div>
        <div className="field">
          <label htmlFor="phone">{f.phone} *</label>
          <div className="flex items-stretch gap-2">
            {dial && <span className="flex items-center rounded-md border border-line bg-paper px-2 text-ink-soft" aria-hidden>+{dial}</span>}
            <input id="phone" name="phone" type="tel" inputMode="tel" required autoComplete={india ? "tel-national" : "tel"} placeholder={india ? "98XXXXXXXX" : dial ? "" : "+…"} className="min-w-0 flex-1" {...aria("phone")} />
          </div>
          {!india && <span className="text-sm text-ink-soft">{f.phoneIntlHint}</span>}
          {msg("phone")}
        </div>
        <div className="field">
          <label htmlFor="email">{f.email}</label>
          <input id="email" name="email" type="email" autoComplete="email" {...aria("email")} />
          {msg("email")}
        </div>
        <div className="field">
          <label htmlFor="org">{f.org}</label>
          <input id="org" name="org" autoComplete="organization" />
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        {legend(3)}
        {select("stay", f.stay, f.arrange)}
        {select("travel", f.travel, f.arrange)}
        <div className="field sm:col-span-2">
          <label htmlFor="message">{f.message}</label>
          <textarea id="message" name="message" rows={3} maxLength={1000} />
        </div>
      </fieldset>

      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company_website">Website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 border-t border-line pt-6">
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" value="1" required className="mt-1.5 h-5 w-5 shrink-0 accent-[var(--brand)]" {...aria("consent")} />
          <span>{f.consent} *</span>
        </label>
        {msg("consent")}
        <p className="text-sm text-ink-soft">🔒 {f.privacy}</p>
        {TURNSTILE && (
          <>
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
            <div className="cf-turnstile" data-sitekey={TURNSTILE} data-language={locale} data-theme="light" data-size="flexible" data-appearance="interaction-only" />
          </>
        )}
        <button type="submit" disabled={pending} className="btn btn-primary justify-self-start">
          {pending ? f.sending : f.submit}
        </button>
      </div>
    </form>
  );
}
