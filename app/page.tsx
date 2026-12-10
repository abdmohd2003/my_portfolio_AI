import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Database,
  Globe,
  Mail,
  Star,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ChatWidget } from "@/components/chat/chat-widget";
import EmailGenerator from "@/components/email/email-generator";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/fade-in";
import { Rim } from "@/components/ui/rim";
import { SectionShell } from "@/components/ui/section-shell";
import { StatusDevice } from "@/components/y2k/status-device";
import { Swooshes } from "@/components/y2k/swooshes";
import { siteConfig } from "@/content/site";
import { experienceItems, projectItems, skillGroups } from "@/content/portfolio";
import { getResumeContent } from "@/lib/resume";

const focusAreas = [
  { icon: Code2, title: "Frontend", text: "React, Next.js, TypeScript, and polished product interfaces." },
  { icon: Database, title: "Backend", text: "Node.js, Express, APIs, and database-driven application design." },
  { icon: Cpu, title: "AI", text: "LLM-driven workflows, prompt design, and AI product development." },
];

const defaultSummary =
  "I build modern, scalable web applications and AI-powered products that solve real business problems. My work focuses on building clean product experiences, strong backend architecture, and practical AI features that improve how software operates.";

export default async function Home() {
  const resume = await getResumeContent();
  const aboutText = resume.summary ?? defaultSummary;
  const skills = resume.skills.length > 0 ? resume.skills : skillGroups;
  const experience = resume.experience.length > 0 ? resume.experience : experienceItems;

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Navbar />

        <main className="pb-16 pt-2">
          <FadeIn id="home" className="y2k-panel scroll-mt-28">
            <Swooshes />
            <Rim label="portfolio.exe / home" className="relative" />

            <div className="relative p-6 md:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="led">{siteConfig.profile.availability}</Badge>
                <Badge variant="secondary">AI &amp; Full Stack Developer</Badge>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
                <div className="min-w-0">
                  <p className="font-mono text-lg tracking-[0.14em] text-ink-soft">{siteConfig.profile.name}</p>
                  <h1 className="mt-4 max-w-2xl font-display text-4xl font-black leading-[1.15] tracking-tight md:text-6xl">
                    <span className="y2k-chrome-text">{siteConfig.profile.title}</span>
                  </h1>
                  <p className="mt-6 max-w-xl text-base leading-8 text-ink-soft md:text-lg">
                    {siteConfig.profile.positioning}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link href="#projects" className={buttonClasses({ size: "lg" })}>
                      View Projects
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link href="#contact" className={buttonClasses({ variant: "secondary", size: "lg" })}>
                      Contact me
                    </Link>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {siteConfig.socialLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        aria-label={link.ariaLabel}
                        className="y2k-chip min-h-11 px-4 text-sm transition hover:border-cobalt hover:text-cobalt-deep"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>

                <StatusDevice />
              </div>
            </div>
          </FadeIn>

          <SectionShell
            id="about"
            eyebrow="About"
            title="Building products that combine engineering depth with real user value"
            description="I work at the intersection of modern web development, backend systems, and AI-powered experiences."
            className="mt-16 md:mt-20"
          >
            <div className="space-y-6">
              <Card className="p-6">
                <p className="text-base leading-8 text-ink-soft">{aboutText}</p>
              </Card>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {focusAreas.map(({ icon: Icon, title, text }) => (
                  <Card key={title} interactive className="p-5">
                    <span className="y2k-icon" aria-hidden="true">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-soft">{text}</p>
                  </Card>
                ))}
              </div>
            </div>
          </SectionShell>

          <SectionShell
            id="skills"
            eyebrow="Skills"
            title="Technologies that support product delivery from idea to deployment"
            description="My work spans frontend, backend, data, and AI implementation."
            className="mt-16 md:mt-20"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {skills.map((group) => {
                // Groups with long items span two columns so chips don't wrap into ovals.
                const hasLongItem = group.items.some((item) => item.length > 20);
                return (
                  <Card
                    key={group.title}
                    interactive
                    className={["p-5", hasLongItem ? "md:col-span-2" : ""].join(" ")}
                  >
                    <h3 className="font-display text-lg font-bold text-ink">{group.title}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className="y2k-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </Card>
                );
              })}
            </div>
          </SectionShell>

          <SectionShell
            id="experience"
            eyebrow="Experience"
            title="Professional experience and product-focused engineering work"
            description="This section is intentionally structured for easy updates as new roles and responsibilities are added."
            className="mt-16 md:mt-20"
          >
            <div className="space-y-6">
              {experience.map((item, index) => (
                <Card key={`${item.company}-${item.role}-${index}`} className="p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-display text-xl font-bold text-ink">{item.role}</p>
                      <p className="mt-1 text-base font-semibold text-cobalt-deep">{item.company}</p>
                      <p className="mt-1 text-sm text-ink-soft">{item.location}</p>
                    </div>
                    <span className="y2k-chip y2k-chip--blue self-start font-mono tracking-[0.1em]">{item.period}</span>
                  </div>

                  <p className="mt-5 text-base leading-7 text-ink-soft">{item.description}</p>

                  {item.achievements.length > 0 || item.technologies.length > 0 ? (
                    <div className="mt-5 grid gap-6 md:grid-cols-2">
                      {item.achievements.length > 0 ? (
                        <div>
                          <p className="mb-3 font-mono text-sm uppercase tracking-[0.14em] text-ink-soft">Achievements</p>
                          <ul className="space-y-2 text-sm text-ink">
                            {item.achievements.map((achievement, achievementIndex) => (
                              <li key={`${achievement}-${achievementIndex}`} className="flex gap-2">
                                <Star className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {item.technologies.length > 0 ? (
                        <div>
                          <p className="mb-3 font-mono text-sm uppercase tracking-[0.14em] text-ink-soft">Technologies</p>
                          <div className="flex flex-wrap gap-2">
                            {item.technologies.map((tech, techIndex) => (
                              <span key={`${tech}-${techIndex}`} className="y2k-chip y2k-chip--blue">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </Card>
              ))}
            </div>
          </SectionShell>

          <SectionShell
            id="projects"
            eyebrow="Projects"
            title="Selected work that demonstrates product thinking and engineering execution"
            description="The project list is intentionally centralized so new work can be added without rewriting the sections."
            className="mt-16 md:mt-20"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {projectItems.map((project) => (
                <Card key={project.title} interactive className="flex h-full flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink">{project.title}</h3>
                      <p className="mt-2 text-sm font-medium text-cobalt-deep">{project.shortDescription}</p>
                    </div>
                    {project.featured ? (
                      <Badge variant="primary">Featured</Badge>
                    ) : (
                      <Badge variant="neutral">Case study</Badge>
                    )}
                  </div>

                  <p className="mt-5 flex-1 text-sm leading-7 text-ink-soft">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="y2k-chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={`/projects/${project.slug}`} className={buttonClasses({ size: "sm" })}>
                      View case study
                    </Link>
                    <a href={project.githubUrl} className={buttonClasses({ variant: "secondary", size: "sm" })}>
                      GitHub
                    </a>
                    {project.liveUrl && project.liveUrl !== "#" ? (
                      <a href={project.liveUrl} className={buttonClasses({ variant: "secondary", size: "sm" })}>
                        Live Demo
                      </a>
                    ) : null}
                  </div>
                </Card>
              ))}
            </div>
          </SectionShell>

          <SectionShell
            id="contact"
            eyebrow="Contact"
            title="Let’s build something useful together"
            description="Reach out for product work, full-stack development, or AI-powered application projects."
            className="mt-16 md:mt-20"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <Card className="self-start p-6">
                <div className="space-y-5">
                  {[
                    { icon: Mail, label: "Email", value: siteConfig.profile.email },
                    { icon: Globe, label: "Availability", value: siteConfig.profile.availability },
                    { icon: BriefcaseBusiness, label: "Focus", value: "Full-stack builds and AI product work" },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3">
                      <span className="y2k-icon" aria-hidden="true">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-sm uppercase tracking-[0.14em] text-ink-soft">{label}</p>
                        <p className="mt-1 break-all text-base font-medium text-ink">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="min-w-0 p-6">
                <EmailGenerator />
              </Card>
            </div>
          </SectionShell>
        </main>

        <Footer />
      </div>

      <ChatWidget />
    </div>
  );
}
