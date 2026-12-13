import { NextResponse } from "next/server";

import { guardAdminRequest } from "@/lib/admin-guard";
import { GithubError, listRepos } from "@/lib/github";

export async function GET(request: Request) {
  const blocked = await guardAdminRequest(request);
  if (blocked) return blocked;

  try {
    const repos = await listRepos();
    return NextResponse.json({ repos });
  } catch (error) {
    if (error instanceof GithubError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    console.error("GitHub repo list failed:", error);
    return NextResponse.json({ error: "Could not read repositories from GitHub." }, { status: 502 });
  }
}
