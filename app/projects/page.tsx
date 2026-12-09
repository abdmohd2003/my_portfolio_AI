import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projectItems } from "@/content/portfolio";
import { buttonClasses } from "@/components/ui/button";
import { Rim } from "@/components/ui/rim";

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Link href="/" className={buttonClasses({ variant: "secondary", size: "sm" })}>
        Back to home
      </Link>

      <section className="y2k-panel mt-8">
        <Rim label="portfolio.exe / projects" />

        <div className="p-6 md:p-8">
          <h1 className="font-display text-4xl font-black leading-[1.15] tracking-tight md:text-5xl">
            <span className="y2k-chrome-text">Selected work</span>
          </h1>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projectItems.map((project) => (
              <div key={project.slug} className="y2k-card y2k-card-hover p-6">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-xl font-bold text-ink">{project.title}</h2>
                  {project.featured ? <span className="y2k-chip y2k-chip--blue">Featured</span> : null}
                </div>

                <p className="mt-4 text-sm leading-7 text-ink-soft">{project.shortDescription}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="y2k-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link href={`/projects/${project.slug}`} className={`${buttonClasses({ size: "sm" })} mt-6`}>
                  View case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
