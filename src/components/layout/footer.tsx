import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="pb-28 pt-4">
      <div className="y2k-bar flex flex-col gap-4 px-5 py-4 text-sm text-ink-soft md:flex-row md:items-center md:justify-between md:px-7">
        <p>
          © {new Date().getFullYear()} {siteConfig.profile.name}. Built with Next.js and TypeScript.
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {siteConfig.socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-label={link.ariaLabel}
              className="inline-flex min-h-11 items-center font-medium text-ink transition hover:text-cobalt"
            >
              {link.label}
            </Link>
          ))}
          <span className="y2k-chip y2k-chip--led">Y2K compliant</span>
        </div>
      </div>
    </footer>
  );
}
