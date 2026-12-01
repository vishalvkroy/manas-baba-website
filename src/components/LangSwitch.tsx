"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Links to the same page in the other language. Hindi at "/x", English at "/en/x". */
/* Switching language swaps the root layout (a full navigation), so prefetching it only wastes a request. */
export function LangSwitch({ to, label, text }: { to: "hi" | "en"; label: string; text: string }) {
  const path = usePathname() || "/";
  const base = path === "/en" ? "/" : path.startsWith("/en/") ? path.slice(3) : path;
  const href = to === "en" ? (base === "/" ? "/en" : `/en${base}`) : base;
  return (
    <Link href={href} prefetch={false} hrefLang={to === "en" ? "en-IN" : "hi-IN"} lang={to} aria-label={label} className="rounded-full border border-line px-3 py-1.5 text-sm font-semibold hover:border-brand hover:text-brand">
      {text}
    </Link>
  );
}
