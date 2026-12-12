import { NextResponse, type NextRequest } from "next/server";
import { exists } from "./lib/known-slugs";

/**
 * Hindi is served at the root ("/katha"), English at "/en/katha".
 * Internally every page lives under app/[lang], so root paths are rewritten to /hi.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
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
  if (!(await exists(isEn ? pathname.slice(3) : pathname))) {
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
