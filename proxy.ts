import { NextResponse, type NextRequest } from "next/server";

import { areaPathDestination } from "@/lib/cityServiceRedirect";

/** Set by draftMode().enable() in /next/preview. */
const DRAFT_COOKIE = "__prerender_bypass";
const DRAFT_OFF_PARAM = "cms_draft";
const DRAFT_ROUTE_PREFIX = "/next/draft";

function shouldServeDraft(request: NextRequest): boolean {
  if (!request.cookies.has(DRAFT_COOKIE)) return false;
  return request.nextUrl.searchParams.get(DRAFT_OFF_PARAM) !== "off";
}

/**
 * Area redirects that depend on today's date live here instead of next.config.ts,
 * which is fixed at build time. Every rule resolves to its final page in one hop
 * and is sent as 301 (NextResponse.redirect(url, 301) — not 308).
 *
 * Public pages stay on the ISR cache. A preview visitor (draft cookie) is rewritten
 * to the dynamic draft route instead, unless the draft route already found no draft
 * and sent them back with `cms_draft=off`.
 */
export function proxy(request: NextRequest) {
  const destination = areaPathDestination(request.nextUrl.pathname);
  if (destination) {
    const url = request.nextUrl.clone();
    url.pathname = destination;
    return NextResponse.redirect(url, 301);
  }
  if (shouldServeDraft(request)) {
    const url = request.nextUrl.clone();
    url.pathname = `${DRAFT_ROUTE_PREFIX}${request.nextUrl.pathname === "/" ? "" : request.nextUrl.pathname}`;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|api(?:/|$)|admin(?:/|$)|next(?:/|$)|.*\\..*).*)"],
};
