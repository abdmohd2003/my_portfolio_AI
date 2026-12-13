import { getPublishedProjects } from "@/lib/projects";

/**
 * Project knowledge for the AI assistant.
 * It is built from `content/projects/*.json` (published entries only), so the
 * assistant always talks about the same projects the site shows.
 */

export const projectsKnowledge = getPublishedProjects().map((project) => ({
  title: project.title,
  summary: project.shortDescription,
  description: project.description,
  problem: project.problem,
  solution: project.solution,
  features: project.features,
  tags: project.tags,
}));
