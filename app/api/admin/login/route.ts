import { NextResponse } from "next/server";
import { z } from "zod";

import {
  ADMIN_COOKIE,
  ADMIN_COOKIE_MAX_AGE,
  adminAuthConfigured,
  checkPassword,
  createSessionToken,
  isSameOrigin,
} from "@/lib/admin-auth";
import { createRateLimiter, getClientIp } from "@/lib/rate-limit";

const schema = z.object({ password: z.string().min(1).max(200) });
const checkRateLimit = createRateLimiter(5);

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Blocked request from another site." }, { status: 403 });
  }

  if (!checkRateLimit(getClientIp(request))) {
    return NextResponse.json({ error: "Too many tries. Wait a minute and try again." }, { status: 429 });
  }

  if (!adminAuthConfigured()) {
    return NextResponse.json(
      { error: "Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET in the server environment first." },
      { status: 503 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Enter your password." }, { status: 400 });
  }

  if (!checkPassword(parsed.data.password)) {
    return NextResponse.json({ error: "Wrong password." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });

  response.cookies.set(ADMIN_COOKIE, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });

  return response;
}
