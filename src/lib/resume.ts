import { loadPrivatePortfolio } from "@/lib/private-data";
import { mergeResumeContent, type ResumeContent } from "@/lib/resume-merge";

/**
 * Reads the private resume file (outside the repository) for the site content.
 * Returns empty values when the file is missing, so the bundled content is used.
 */
export async function getResumeContent(): Promise<ResumeContent> {
  const privatePortfolio = await loadPrivatePortfolio();
  return mergeResumeContent(privatePortfolio);
}
