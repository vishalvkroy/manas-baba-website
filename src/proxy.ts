import { NextResponse, type NextRequest } from "next/server";

/**
 * Hindi is served at the root ("/katha"), English at "/en/katha".
 * Internally every page lives under app/[lang], so root paths are rewritten to /hi.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return;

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
