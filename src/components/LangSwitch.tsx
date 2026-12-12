"use client";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";

/** Links to the same page in the other language. Hindi at "/x", English at "/en/x". */
/* Switching language swaps the root layout (a full navigation), so prefetching it only wastes a request. */
export function LangSwitch({ to, label, text }: { to: "hi" | "en"; label: string; text: string }) {
  const path = usePathname() || "/";
  // Hindi pages are rewritten to /hi/x internally, so the server render sees that prefix too.
  const base = path === "/en" || path === "/hi" ? "/" : /^\/(en|hi)\//.test(path) ? path.slice(3) : path;
  // English-only pages (blog, katha abroad) have no Hindi twin: send Hindi readers to the booking page.
  const englishOnly = /^\/(blog|katha-abroad)(\/|$)/.test(base);
  const href = to === "en" ? (base === "/" ? "/en" : `/en${base}`) : englishOnly ? "/katha-aayojan" : base;
  return (
    <Link href={href} prefetch={false} hrefLang={to === "en" ? "en-IN" : "hi-IN"} lang={to} aria-label={label} className="rounded-full border border-line px-3 py-1.5 text-sm font-semibold hover:border-brand hover:text-brand">
      {text}
    </Link>
  );
}
