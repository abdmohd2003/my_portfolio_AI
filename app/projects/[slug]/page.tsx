import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getPublishedProject, getPublishedProjects } from "@/lib/projects";
import { buttonClasses } from "@/components/ui/button";
import { InfoRows } from "@/components/ui/info-rows";
import { Rim } from "@/components/ui/rim";

// Only published slugs are built. Any other slug is a real 404, so drafts stay out.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const project = getPublishedProject(resolvedParams.slug);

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
  const project = getPublishedProject(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const projectIndex = getPublishedProjects().findIndex((item) => item.slug === project.slug) + 1;

  return (
    <main className="mx-auto max-w-5xl px-4 pb-28 pt-10 sm:px-6 lg:px-8 lg:pt-12">
      <Link href="/" className={buttonClasses({ variant: "secondary", size: "sm" })}>
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <article className="y2k-panel mt-8">
        <Rim label="Project case study" />

        <div className="p-6 md:p-10">
          <div className="border-t border-edge/45 pt-5">
            <p className="y2k-kicker">
              <span className="text-cobalt-deep">{String(projectIndex).padStart(2, "0")}</span>
              <span aria-hidden="true"> / </span>
              <span>case study</span>
            </p>
            <h1 className="mt-3 font-display text-4xl font-black leading-[1.1] tracking-tight md:text-5xl">
              <span className="y2k-chrome-text">{project.title}</span>
            </h1>
          </div>

          {project.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.coverImage}
              alt={`${project.title} cover`}
              className="mt-6 aspect-[16/9] w-full rounded-xl border border-edge/45 object-cover"
            />
          ) : null}

          <InfoRows
            className="mt-6 max-w-3xl"
            rows={[
              ...(project.category ? [{ label: "Category", value: project.category }] : []),
              ...(project.role ? [{ label: "Role", value: project.role }] : []),
              { label: "Stack", value: project.tags.join("  ·  ") },
              ...(project.liveUrl && project.liveUrl !== "#"
                ? [{ label: "Live", value: <a href={project.liveUrl} className="text-cobalt-deep hover:underline">{project.liveUrl}</a> }]
                : []),
              { label: "Source", value: <a href={project.githubUrl} className="break-all text-cobalt-deep hover:underline">{project.githubUrl}</a> },
            ]}
          />

          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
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

          <div className="mt-10 grid gap-8 border-t border-edge/45 pt-6 md:grid-cols-2 md:gap-10">
            <section>
              <h2 className="flex items-baseline gap-3 font-display text-xl font-bold text-ink">
                <span className="y2k-kicker">01</span>
                Problem
              </h2>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{project.problem}</p>
            </section>

            <section>
              <h2 className="flex items-baseline gap-3 font-display text-xl font-bold text-ink">
                <span className="y2k-kicker">02</span>
                Solution
              </h2>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{project.solution}</p>
            </section>
          </div>

          <section className="mt-8 border-t border-edge/45 pt-6">
            <h2 className="flex items-baseline gap-3 font-display text-2xl font-bold text-ink">
              <span className="y2k-kicker">03</span>
              What it includes
            </h2>
            <ul className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 border-t border-edge/30 pt-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                  <span className="text-sm leading-6 text-ink">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8 border-t border-edge/45 pt-6">
            <h2 className="flex items-baseline gap-3 font-display text-2xl font-bold text-ink">
              <span className="y2k-kicker">04</span>
              Why it matters
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-ink-soft">
              This project reflects a product-first development approach: understanding the user problem, designing a clean experience,
              and building a stable foundation that can scale as requirements evolve.
            </p>
          </section>

          {project.contributions.length > 0 ? (
            <section className="mt-8 border-t border-edge/45 pt-6">
              <h2 className="font-display text-2xl font-bold text-ink">What I contributed</h2>
              <ul className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
                {project.contributions.map((contribution) => (
                  <li key={contribution} className="flex items-start gap-3 border-t border-edge/30 pt-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                    <span className="text-sm leading-6 text-ink">{contribution}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.highlights ? (
            <section className="mt-8 border-t border-edge/45 pt-6">
              <h2 className="font-display text-2xl font-bold text-ink">Technical highlights</h2>
              <p className="mt-3 max-w-3xl whitespace-pre-line text-sm leading-7 text-ink-soft">{project.highlights}</p>
            </section>
          ) : null}

          {project.images.length > 0 ? (
            <section className="mt-8 border-t border-edge/45 pt-6">
              <h2 className="font-display text-2xl font-bold text-ink">Gallery</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {project.images.map((image) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={image}
                    src={image}
                    alt=""
                    loading="lazy"
                    className="w-full rounded-xl border border-edge/45 object-cover"
                  />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </article>
    </main>
  );
}
