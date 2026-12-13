/**
 * Small GitHub REST client used by the admin import and sync features.
 * The token stays in the server environment and never reaches the browser.
 */

const API_ROOT = "https://api.github.com";

export type GithubRepo = {
  fullName: string;
  name: string;
  description: string;
  htmlUrl: string;
  homepage: string;
  topics: string[];
  language: string;
  isPrivate: boolean;
  isArchived: boolean;
  stars: number;
  pushedAt: string;
};

type RawRepo = {
  full_name?: string;
  name?: string;
  description?: string | null;
  html_url?: string;
  homepage?: string | null;
  topics?: string[];
  language?: string | null;
  private?: boolean;
  archived?: boolean;
  stargazers_count?: number;
  pushed_at?: string;
};

export class GithubError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "GithubError";
  }
}

function token() {
  return process.env.GITHUB_TOKEN ?? "";
}

export function githubConfigured() {
  return token().length > 0;
}

function repoSetting(name: string, fallback: string) {
  return process.env[name]?.trim() || fallback;
}

/** The repository that holds this site's content, e.g. "owner/name". */
export function contentRepo() {
  return repoSetting("GITHUB_CONTENT_REPO", "abdmohd2003/my_portfolio_AI");
}

export function contentBranch() {
  return repoSetting("GITHUB_CONTENT_BRANCH", "main");
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!githubConfigured()) {
    throw new GithubError("GITHUB_TOKEN is not set on the server.", 503);
  }

  let response: Response;

  try {
    response = await fetch(`${API_ROOT}${path}`, {
      ...init,
      cache: "no-store",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token()}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "portfolio-admin",
        ...(init.headers ?? {}),
      },
    });
  } catch {
    throw new GithubError("GitHub could not be reached. Check your connection and try again.", 502);
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new GithubError("GitHub rejected the token. Check GITHUB_TOKEN.", 401);
    }
    if (response.status === 404) {
      throw new GithubError("Not found. The token may not have access to that repository.", 404);
    }
    if (response.status === 403 || response.status === 429) {
      if (response.headers.get("x-ratelimit-remaining") === "0") {
        throw new GithubError("The GitHub API rate limit is used up. Wait for it to reset, then try again.", 429);
      }
      throw new GithubError("GitHub refused the request. Check the token permissions.", response.status);
    }
    throw new GithubError(`GitHub returned status ${response.status}.`, response.status);
  }

  return (await response.json()) as T;
}

function toRepo(raw: RawRepo): GithubRepo {
  return {
    fullName: raw.full_name ?? "",
    name: raw.name ?? "",
    description: raw.description ?? "",
    htmlUrl: raw.html_url ?? "",
    homepage: raw.homepage ?? "",
    topics: Array.isArray(raw.topics) ? raw.topics : [],
    language: raw.language ?? "",
    isPrivate: Boolean(raw.private),
    isArchived: Boolean(raw.archived),
    stars: raw.stargazers_count ?? 0,
    pushedAt: raw.pushed_at ?? "",
  };
}

/** Repositories the token owner can see: own, collaborator and organization repos. */
export async function listRepos(): Promise<GithubRepo[]> {
  const raw = await request<RawRepo[]>(
    "/user/repos?per_page=100&sort=pushed&affiliation=owner,collaborator,organization_member",
  );

  return raw.map(toRepo).filter((repo) => repo.fullName);
}

export async function getRepo(fullName: string): Promise<GithubRepo> {
  return toRepo(await request<RawRepo>(`/repos/${fullName}`));
}

type ContentResponse = { content?: string; sha?: string; encoding?: string };

/** Reads a file from the content repository. Returns null when it does not exist. */
export async function readRepoFile(filePath: string): Promise<{ text: string; sha: string } | null> {
  try {
    const data = await request<ContentResponse>(
      `/repos/${contentRepo()}/contents/${filePath}?ref=${encodeURIComponent(contentBranch())}`,
    );

    if (!data.content) return null;

    return {
      text: Buffer.from(data.content, "base64").toString("utf-8"),
      sha: data.sha ?? "",
    };
  } catch (error) {
    if (error instanceof GithubError && error.status === 404) return null;
    throw error;
  }
}

/** Creates or updates a file with one commit. */
export async function writeRepoFile(filePath: string, text: string, message: string) {
  const existing = await readRepoFile(filePath);

  await request(`/repos/${contentRepo()}/contents/${filePath}`, {
    method: "PUT",
    body: JSON.stringify({
      message,
      content: Buffer.from(text, "utf-8").toString("base64"),
      branch: contentBranch(),
      ...(existing?.sha ? { sha: existing.sha } : {}),
    }),
  });
}
