import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

/**
 * Project content lives as one JSON file per project in `content/projects/`.
 * The admin dashboard (Sveltia CMS) and the GitHub importer write those files.
 * Everything here reads them from disk at build/request time.
 */

export const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const projectFileSchema = z.object({
  title: z.string().trim().min(1),
  slug: z.string().trim().regex(slugPattern),
  category: z.string().trim().default(""),
  shortDescription: z.string().trim().default(""),
  description: z.string().trim().default(""),
  role: z.string().trim().default(""),
  contributions: z.array(z.string()).default([]),
  problem: z.string().trim().default(""),
  solution: z.string().trim().default(""),
  highlights: z.string().trim().default(""),
  features: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().trim().default(""),
  images: z.array(z.string()).default([]),
  githubUrl: z.string().trim().default(""),
  liveUrl: z.string().trim().default(""),
  githubRepo: z.string().trim().default(""),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  order: z.number().int().default(999),
});

export type Project = z.infer<typeof projectFileSchema> & {
  /** Where the JSON file lives, used by the admin store. */
  filePath: string;
};

function sortProjects(projects: Project[]) {
  return [...projects].sort((a, b) => (a.order === b.order ? a.title.localeCompare(b.title) : a.order - b.order));
}

/** Every project in the content folder, drafts included. Server-side only. */
export function getAllProjects(): Project[] {
  let entries: string[];

  try {
    entries = fs.readdirSync(PROJECTS_DIR);
  } catch {
    return [];
  }

  const projects: Project[] = [];

  for (const entry of entries) {
    if (!entry.endsWith(".json")) continue;

    const filePath = path.join(PROJECTS_DIR, entry);
    const fileSlug = entry.replace(/\.json$/, "");

    try {
      const parsed = projectFileSchema.safeParse(JSON.parse(fs.readFileSync(filePath, "utf-8")));

      if (!parsed.success) {
        console.error(`[projects] Skipping ${entry}: ${parsed.error.issues[0]?.message ?? "invalid data"}`);
        continue;
      }

      if (parsed.data.slug !== fileSlug) {
        console.warn(`[projects] ${entry} has slug "${parsed.data.slug}" but the file name says "${fileSlug}".`);
      }

      projects.push({ ...parsed.data, filePath });
    } catch (error) {
      console.error(`[projects] Skipping ${entry}:`, error);
    }
  }

  return sortProjects(projects);
}

/** Only published projects may reach public pages, the sitemap, or the AI. */
export function getPublishedProjects(): Project[] {
  return getAllProjects().filter((project) => !project.draft);
}

export function getPublishedProject(slug: string): Project | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return getPublishedProjects().filter((project) => project.featured);
}

export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
