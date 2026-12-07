"use client";

import { useActionState } from "react";
import { login } from "../actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block">
        <span className="text-sm font-semibold">पासवर्ड</span>
        <input
          name="password" type="password" required autoComplete="current-password" autoFocus
          className="mt-1 w-full rounded-md border border-line bg-card px-3 py-2.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
        />
      </label>
      {error && <p role="alert" className="text-sm font-semibold text-[#a42b1c]">{error}</p>}
      <button disabled={pending} className="w-full rounded-md bg-brand px-4 py-2.5 font-semibold text-brand-ink disabled:opacity-60">
        {pending ? "जाँच हो रही है…" : "लॉग इन करें"}
      </button>
    </form>
  );
}
