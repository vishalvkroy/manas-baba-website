"use client";

import { useActionState } from "react";
import { submitBooking, type BookingState } from "@/lib/booking";
import type { Dictionary } from "@/i18n/dictionary";

type Option = { value: string; label: string };

export function BookingForm({ f, kathas, states, whatsapp, defaultKatha, locale }: {
  f: Dictionary["form"]; kathas: Option[]; states: Option[]; whatsapp: string; defaultKatha?: string; locale: string;
}) {
  const [state, action, pending] = useActionState<BookingState, FormData>(submitBooking, { ok: false });
  const err = (k: keyof NonNullable<BookingState["errors"]>) => state.errors?.[k];
  const msg = (k: keyof NonNullable<BookingState["errors"]>) =>
    err(k) && <span id={`${k}-err`} className="err">{err(k) === "phone" ? f.errPhone : f.errRequired}</span>;
  const aria = (k: keyof NonNullable<BookingState["errors"]>) =>
    err(k) ? { "aria-invalid": true as const, "aria-describedby": `${k}-err` } : {};

  if (state.ok) {
    return (
      <div role="status" className="rounded-2xl border border-line bg-card p-8 text-center">
        <p className="font-display text-2xl text-accent">🙏 {f.success}</p>
        <p className="mt-2 text-3xl font-semibold tracking-wider">{state.ref}</p>
        <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Katha booking ${state.ref}`)}`} rel="noopener" className="btn btn-primary mt-6">WhatsApp</a>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-5 rounded-2xl border border-line bg-card p-5 shadow-sm sm:grid-cols-2 sm:p-8">
      <input type="hidden" name="locale" value={locale} />
      {state.errors && <p role="alert" className="err sm:col-span-2">{f.error}</p>}
      {state.failed && (
        <p role="alert" className="err sm:col-span-2">
          {f.failed} <a href={`https://wa.me/${whatsapp}`} rel="noopener" className="underline">WhatsApp</a>
        </p>
      )}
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
        <label htmlFor="state">{f.state} *</label>
        <select id="state" name="state" required defaultValue="" {...aria("state")}>
          <option value="" disabled>{f.select}</option>
          {states.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        {msg("state")}
      </div>
      <div className="field">
        <label htmlFor="city">{f.city} *</label>
        <input id="city" name="city" required autoComplete="address-level2" {...aria("city")} />
        {msg("city")}
      </div>
      <div className="field">
        <label htmlFor="venue">{f.venueType}</label>
        <select id="venue" name="venue" defaultValue="">
          <option value="">{f.select}</option>
          {f.venues.map((v) => <option key={v}>{v}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="audience">{f.audience}</label>
        <select id="audience" name="audience" defaultValue="">
          <option value="">{f.select}</option>
          {f.audiences.map((v) => <option key={v}>{v}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="name">{f.name} *</label>
        <input id="name" name="name" required autoComplete="name" {...aria("name")} />
        {msg("name")}
      </div>
      <div className="field">
        <label htmlFor="phone">{f.phone} *</label>
        <input id="phone" name="phone" type="tel" inputMode="numeric" required autoComplete="tel" placeholder="98XXXXXXXX" {...aria("phone")} />
        {msg("phone")}
      </div>
      <div className="field">
        <label htmlFor="email">{f.email}</label>
        <input id="email" name="email" type="email" autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="org">{f.org}</label>
        <input id="org" name="org" autoComplete="organization" />
      </div>
      <div className="field sm:col-span-2">
        <label htmlFor="message">{f.message}</label>
        <textarea id="message" name="message" rows={3} />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company_website">Website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={pending} className="btn btn-primary sm:col-span-2 sm:justify-self-start">
        {pending ? f.sending : f.submit}
      </button>
    </form>
  );
}
