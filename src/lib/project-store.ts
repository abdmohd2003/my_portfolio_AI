import fs from "node:fs/promises";
import path from "node:path";

import { GithubError, githubConfigured, readRepoFile, writeRepoFile } from "@/lib/github";
import { PROJECTS_DIR, getAllProjects, toSlug } from "@/lib/projects";

/** Path of the project folder inside the Git repository. */
const REPO_PROJECTS_DIR = "content/projects";

export type ProjectRecord = Record<string, unknown>;

/**
 * Reads one project file. The repository copy wins when a token is set, because
 * the deployed app may be older than the latest commit.
 */
export async function readProjectRecord(slug: string): Promise<ProjectRecord | null> {
  if (githubConfigured()) {
    const file = await readRepoFile(`${REPO_PROJECTS_DIR}/${slug}.json`);
    if (!file) return null;

    try {
      return JSON.parse(file.text) as ProjectRecord;
    } catch {
      throw new GithubError(`${slug}.json is not valid JSON in the repository.`, 422);
    }
  }

  try {
    return JSON.parse(await fs.readFile(path.join(PROJECTS_DIR, `${slug}.json`), "utf-8")) as ProjectRecord;
  } catch {
    return null;
  }
}

/**
 * Writes one project file. With a token it commits to GitHub, which is what the
 * deployed site needs. Without a token it writes to the local folder (dev only).
 */
export async function writeProjectRecord(
  slug: string,
  record: ProjectRecord,
  message: string,
): Promise<"github" | "local"> {
  const text = `${JSON.stringify(record, null, 2)}\n`;

  if (githubConfigured()) {
    await writeRepoFile(`${REPO_PROJECTS_DIR}/${slug}.json`, text, message);
    return "github";
  }

  if (process.env.NODE_ENV === "production") {
    throw new GithubError("GITHUB_TOKEN is not set, so content cannot be saved on this deployment.", 503);
  }

  await fs.mkdir(PROJECTS_DIR, { recursive: true });
  await fs.writeFile(path.join(PROJECTS_DIR, `${slug}.json`), text, "utf-8");
  return "local";
}

/** Next free display order number. */
export function nextOrder() {
  return getAllProjects().reduce((max, project) => Math.max(max, project.order), 0) + 1;
}

/** Keeps imported project file names unique. */
export async function uniqueSlug(base: string) {
  const start = toSlug(base) || "project";
  let slug = start;
  let counter = 2;

  while (await readProjectRecord(slug)) {
    slug = `${start}-${counter}`;
    counter += 1;
    if (counter > 50) throw new GithubError("Could not find a free slug for this project.", 409);
  }

  return slug;
}
