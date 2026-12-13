import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { ADMIN_COOKIE, isSameOrigin, verifySessionToken } from "@/lib/admin-auth";

/**
 * Guard for the admin API routes. The proxy also blocks these paths, but the
 * check lives here as well so a route is never protected by one layer only.
 */
export async function guardAdminRequest(request: Request) {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;

  if (!verifySessionToken(token)) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  if (request.method !== "GET" && !isSameOrigin(request)) {
    return NextResponse.json({ error: "Blocked request from another site." }, { status: 403 });
  }

  return null;
}
