import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { projectItems } from "@/content/portfolio";
import { buttonClasses } from "@/components/ui/button";
import { Rim } from "@/components/ui/rim";

export function generateStaticParams() {
  return projectItems.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projectItems.find((item) => item.slug === resolvedParams.slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const project = projectItems.find((item) => item.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Link href="/" className={buttonClasses({ variant: "secondary", size: "sm" })}>
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <article className="y2k-panel mt-8">
        <Rim label="Project case study" />

        <div className="p-6 md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h1 className="font-display text-4xl font-black leading-[1.15] tracking-tight md:text-5xl">
              <span className="y2k-chrome-text">{project.title}</span>
            </h1>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="y2k-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">{project.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.githubUrl} className={buttonClasses({ size: "lg" })}>
              GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {project.liveUrl && project.liveUrl !== "#" ? (
              <a href={project.liveUrl} className={buttonClasses({ variant: "secondary", size: "lg" })}>
                Live demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="y2k-card p-6">
              <h2 className="font-display text-xl font-bold text-ink">Problem</h2>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{project.problem}</p>
            </section>

            <section className="y2k-card p-6">
              <h2 className="font-display text-xl font-bold text-ink">Solution</h2>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{project.solution}</p>
            </section>
          </div>

          <section className="y2k-card mt-8 p-6">
            <h2 className="font-display text-2xl font-bold text-ink">What it includes</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {project.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 rounded-xl bg-[#e8eff8] p-3 shadow-[inset_0_2px_4px_rgba(11,31,68,0.18)]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" aria-hidden="true" />
                  <span className="text-sm text-ink">{feature}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="y2k-card mt-8 p-6">
            <h2 className="font-display text-2xl font-bold text-ink">Why it matters</h2>
            <p className="mt-3 text-sm leading-7 text-ink-soft">
              This project reflects a product-first development approach: understanding the user problem, designing a clean experience,
              and building a stable foundation that can scale as requirements evolve.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}