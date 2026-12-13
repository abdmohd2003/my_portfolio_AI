import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedProjects } from "@/lib/projects";
import { buttonClasses } from "@/components/ui/button";
import { Rim } from "@/components/ui/rim";

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <main className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6 lg:px-8 lg:pt-12">
      <Link href="/" className={buttonClasses({ variant: "secondary", size: "sm" })}>
        Back to home
      </Link>

      <section className="y2k-panel mt-8">
        <Rim label="portfolio.exe / projects" />

        <div className="p-6 md:p-8 lg:p-10">
          <div className="border-t border-edge/45 pt-5">
            <p className="y2k-kicker">
              <span className="text-cobalt-deep">{String(projects.length).padStart(2, "0")}</span>
              <span aria-hidden="true"> / </span>
              <span>case studies</span>
            </p>
            <h1 className="mt-3 font-display text-4xl font-black leading-[1.1] tracking-tight md:text-5xl">
              <span className="y2k-chrome-text">Selected work</span>
            </h1>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {projects.map((project, index) => {
              // Same asymmetric rhythm as the home page grid.
              const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
              return (
                <div
                  key={project.slug}
                  className={`y2k-card y2k-card-hover flex h-full flex-col p-6 ${spans[index % spans.length]}`}
                >
                  <div className="flex items-center justify-between gap-3 border-b border-edge/45 pb-3">
                    <span className="y2k-index">{String(index + 1).padStart(2, "0")}</span>
                    {project.featured ? (
                      <span className="y2k-chip y2k-chip--blue">Featured</span>
                    ) : (
                      <span className="y2k-index">Case study</span>
                    )}
                  </div>

                  {project.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.coverImage}
                      alt=""
                      loading="lazy"
                      className="mt-4 aspect-[16/9] w-full rounded-xl border border-edge/45 object-cover"
                    />
                  ) : null}

                  <h2 className="mt-4 font-display text-xl font-bold leading-tight text-ink">{project.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{project.shortDescription}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="y2k-chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className={`${buttonClasses({ size: "sm" })} group mt-6 self-start`}
                  >
                    View case study
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
