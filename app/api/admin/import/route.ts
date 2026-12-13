import { NextResponse } from "next/server";
import { z } from "zod";

import { guardAdminRequest } from "@/lib/admin-guard";
import { GithubError, getRepo } from "@/lib/github";
import { draftFromRepo } from "@/lib/project-import";
import { nextOrder, uniqueSlug, writeProjectRecord } from "@/lib/project-store";

const schema = z.object({
  fullName: z
    .string()
    .trim()
    .regex(/^[\w.-]+\/[\w.-]+$/, "Use the form owner/repo."),
});

export async function POST(request: Request) {
  const blocked = await guardAdminRequest(request);
  if (blocked) return blocked;

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid repository." }, { status: 400 });
  }

  try {
    const repo = await getRepo(parsed.data.fullName);
    const slug = await uniqueSlug(repo.name);
    const record = draftFromRepo(repo, slug, nextOrder());
    const target = await writeProjectRecord(
      slug,
      record,
      `Add project draft from GitHub: ${repo.fullName}`,
    );

    return NextResponse.json({
      slug,
      target,
      message:
        target === "github"
          ? `Draft saved as content/projects/${slug}.json. The site rebuilds from the new commit.`
          : `Draft saved to content/projects/${slug}.json on this machine.`,
    });
  } catch (error) {
    if (error instanceof GithubError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    console.error("Import failed:", error);
    return NextResponse.json({ error: "The import failed. Nothing was saved." }, { status: 500 });
  }
}
