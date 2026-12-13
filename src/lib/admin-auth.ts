import crypto from "node:crypto";

/**
 * Password login for the small import/sync dashboard.
 * The session is a signed cookie, so no database is needed.
 * GitHub repository access is separate: it uses GITHUB_TOKEN on the server only.
 */

export const ADMIN_COOKIE = "portfolio_admin";
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours, in seconds

function sessionSecret() {
  return process.env.ADMIN_SESSION_SECRET ?? "";
}

function sign(payload: string) {
  return crypto.createHmac("sha256", sessionSecret()).update(payload).digest("hex");
}

export function adminAuthConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && sessionSecret());
}

export function createSessionToken() {
  const payload = String(Date.now());
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined) {
  if (!token || !sessionSecret()) return false;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;

  const expected = sign(payload);
  const given = Buffer.from(signature);
  const wanted = Buffer.from(expected);

  if (given.length !== wanted.length || !crypto.timingSafeEqual(given, wanted)) return false;

  const issuedAt = Number(payload);
  if (!Number.isFinite(issuedAt)) return false;

  return Date.now() - issuedAt < ADMIN_COOKIE_MAX_AGE * 1000;
}

export function checkPassword(value: string) {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!expected) return false;

  const given = Buffer.from(value);
  const wanted = Buffer.from(expected);
  if (given.length !== wanted.length) return false;

  return crypto.timingSafeEqual(given, wanted);
}

/** Blocks form posts from other sites (the cookie alone is not enough). */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const host = request.headers.get("x-forwarded-host") ?? new URL(request.url).host;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
