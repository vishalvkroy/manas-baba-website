import { NextResponse, type NextRequest } from "next/server";
import { correct, exists } from "./lib/known-slugs";
import { PRODUCTION_URL } from "./lib/site";

const CANONICAL_HOST = new URL(PRODUCTION_URL).host;

/**
 * Hindi is served at the root ("/katha"), English at "/en/katha".
 * Internally every page lives under app/[lang], so root paths are rewritten to /hi.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // One host for search engines: www and the workers.dev preview redirect to manasjimaharaj.com.
  const host = request.headers.get("host") ?? "";
  if (!process.env.NEXT_PUBLIC_NOINDEX && host !== CANONICAL_HOST && (host.startsWith("www.") || host.endsWith(".workers.dev"))) {
    return NextResponse.redirect(new URL(pathname + request.nextUrl.search, PRODUCTION_URL), 301);
  }
  // The office dashboard lives outside the language routes.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return;

  // One URL per page: "/events/" redirects to "/events".
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/\/+$/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  // Unknown slugs go to a path no route matches, which renders the 404 page with a 404 status.
  const bare = isEn ? pathname.slice(3) : pathname;
  if (!(await exists(bare))) {
    // A mistyped address goes to the page that was meant ("/gide/..." -> "/guide/...").
    const fixed = await correct(bare);
    if (fixed) return NextResponse.redirect(new URL((isEn ? "/en" : "") + fixed + request.nextUrl.search, request.url), 301);
    const url = request.nextUrl.clone();
    url.pathname = `/${isEn ? "en" : "hi"}/_not-found-page`;
    return NextResponse.rewrite(url);
  }
  if (isEn) return;

  // Pages for organisers abroad are English-only: send the Hindi path to the English page.
  if (/^\/(blog|katha-abroad)(\/|$)/.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname}`;
    return NextResponse.redirect(url, 308);
  }

  // Keep a single canonical URL for Hindi pages.
  if (pathname === "/hi" || pathname.startsWith("/hi/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/hi${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|api|sitemap.xml|robots.txt|icon|.*\\..*).*)"],
};
