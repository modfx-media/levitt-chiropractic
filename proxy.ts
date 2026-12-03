import { NextResponse, type NextRequest } from "next/server";

import { areaPathDestination } from "@/lib/cityServiceRedirect";

/**
 * Area redirects that depend on today's date live here instead of next.config.ts,
 * which is fixed at build time. Every rule resolves to its final page in one hop
 * and is sent as 301 (NextResponse.redirect(url, 301) — not 308).
 */
export function proxy(request: NextRequest) {
  const destination = areaPathDestination(request.nextUrl.pathname);
  if (!destination) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = destination;
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: ["/areas-we-serve/:city", "/areas-we-serve/:city/:service"],
};
