import { NextResponse } from "next/server";
import { z } from "zod";

import { guardAdminRequest } from "@/lib/admin-guard";
import { GithubError, getRepo } from "@/lib/github";
import { syncFromRepo } from "@/lib/project-import";
import { readProjectRecord, writeProjectRecord } from "@/lib/project-store";

const schema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  updateTags: z.boolean().optional().default(false),
});

export async function POST(request: Request) {
  const blocked = await guardAdminRequest(request);
  if (blocked) return blocked;

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  try {
    const { slug, updateTags } = parsed.data;
    const record = await readProjectRecord(slug);

    if (!record) {
      return NextResponse.json({ error: `No project file found for ${slug}.` }, { status: 404 });
    }

    const linked = typeof record.githubRepo === "string" ? record.githubRepo.trim() : "";

    if (!linked) {
      return NextResponse.json(
        { error: "This project is not linked to a GitHub repository. Add one in the dashboard first." },
        { status: 400 },
      );
    }

    const repo = await getRepo(linked);
    const { next, changes } = syncFromRepo(record, repo, { updateTags });

    if (changes.length === 0) {
      return NextResponse.json({ slug, changes, message: "Nothing to update. GitHub data already matches." });
    }

    const target = await writeProjectRecord(slug, next, `Sync ${slug} from GitHub (${changes.join(", ")})`);

    return NextResponse.json({
      slug,
      changes,
      target,
      message: target === "github" ? `Updated ${changes.join(", ")} and committed to GitHub.` : `Updated ${changes.join(", ")} locally.`,
    });
  } catch (error) {
    if (error instanceof GithubError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    console.error("Sync failed:", error);
    return NextResponse.json({ error: "The sync failed. Nothing was saved." }, { status: 500 });
  }
}
