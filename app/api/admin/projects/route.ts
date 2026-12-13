import { NextResponse } from "next/server";

import { guardAdminRequest } from "@/lib/admin-guard";
import { getAllProjects } from "@/lib/projects";

export async function GET(request: Request) {
  const blocked = await guardAdminRequest(request);
  if (blocked) return blocked;

  const projects = getAllProjects().map((project) => ({
    slug: project.slug,
    title: project.title,
    draft: project.draft,
    featured: project.featured,
    order: project.order,
    githubRepo: project.githubRepo,
  }));

  return NextResponse.json({ projects });
}
