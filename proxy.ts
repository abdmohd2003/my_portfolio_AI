import { NextResponse, type NextRequest } from "next/server";

import { ADMIN_COOKIE, verifySessionToken } from "@/lib/admin-auth";

/**
 * Next.js 16 calls this file "proxy" (it replaced middleware).
 * It stops requests to the admin API before they reach a route.
 * The import page stays public, but it fetches nothing without a session.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminApi = pathname.startsWith("/api/admin");
  // The login form needs these before a session exists. The session route only
  // reports flags (signed in or not, is GitHub ready), never content.
  const isPublicAdminRoute =
    pathname === "/api/admin/login" || pathname === "/api/admin/logout" || pathname === "/api/admin/session";

  if (!isAdminApi || isPublicAdminRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_COOKIE)?.value;

  if (!verifySessionToken(token)) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/admin/:path*"],
};
