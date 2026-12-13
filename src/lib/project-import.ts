import type { GithubRepo } from "@/lib/github";

/**
 * Builds a draft project from a GitHub repository.
 * Only facts from GitHub are copied. Nothing is written by hand here.
 */
export function draftFromRepo(repo: GithubRepo, slug: string, order: number) {
  return {
    title: repo.name,
    slug,
    category: "",
    shortDescription: repo.description,
    description: repo.description,
    role: "",
    contributions: [] as string[],
    problem: "",
    solution: "",
    highlights: "",
    features: [] as string[],
    tags: repo.topics.length > 0 ? repo.topics : repo.language ? [repo.language] : [],
    coverImage: "",
    images: [] as string[],
    githubUrl: repo.htmlUrl,
    liveUrl: repo.homepage,
    githubRepo: repo.fullName,
    draft: true,
    featured: false,
    order,
  };
}

/** Fields that a manual sync may change. Everything else stays as you wrote it. */
export function syncFromRepo(
  record: Record<string, unknown>,
  repo: GithubRepo,
  options: { updateTags: boolean },
) {
  const changes: string[] = [];
  const next = { ...record };

  if (next.githubUrl !== repo.htmlUrl) {
    next.githubUrl = repo.htmlUrl;
    changes.push("githubUrl");
  }

  if (next.githubRepo !== repo.fullName) {
    next.githubRepo = repo.fullName;
    changes.push("githubRepo");
  }

  // Only fill the live URL when it is empty. A live URL you typed is never replaced.
  if (!next.liveUrl && repo.homepage) {
    next.liveUrl = repo.homepage;
    changes.push("liveUrl");
  }

  // Tags are your tech stack, so this only happens on an explicit request.
  if (options.updateTags && repo.topics.length > 0) {
    next.tags = repo.topics;
    changes.push("tags");
  }

  return { next, changes };
}
