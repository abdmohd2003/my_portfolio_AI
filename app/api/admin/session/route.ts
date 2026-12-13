import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { ADMIN_COOKIE, adminAuthConfigured, verifySessionToken } from "@/lib/admin-auth";
import { contentBranch, contentRepo, githubConfigured } from "@/lib/github";

export async function GET() {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;

  return NextResponse.json({
    authenticated: verifySessionToken(token),
    passwordReady: adminAuthConfigured(),
    githubReady: githubConfigured(),
    repo: contentRepo(),
    branch: contentBranch(),
  });
}
