import Link from "next/link";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { OpenChatButton } from "@/components/layout/open-chat-button";

const navLinkClass =
  "inline-flex min-h-11 shrink-0 items-center rounded-full px-4 font-display text-xs font-semibold tracking-wider text-ink transition hover:bg-white/70 hover:text-cobalt-deep";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 py-3 md:py-6">
      <div className="y2k-bar px-3 py-2 md:px-5 md:py-2.5">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="#home"
            className="flex min-h-11 min-w-0 items-center gap-3 font-display text-xs font-bold tracking-wide text-ink sm:text-sm"
          >
            <span className="y2k-logo-orb" aria-hidden="true">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="truncate">{siteConfig.profile.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {siteConfig.navigation.map((item) => (
              <Link key={item} href={`#${item.toLowerCase()}`} className={navLinkClass}>
                {item}
              </Link>
            ))}
          </nav>

          <OpenChatButton />
        </div>

        {/* Mobile: links live in a horizontally scrollable row under the logo row */}
        <nav
          aria-label="Primary mobile"
          className="-mx-1 mt-1 flex gap-1 overflow-x-auto border-t border-edge/40 pt-1 md:hidden"
        >
          {siteConfig.navigation.map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} className={navLinkClass}>
              {item}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
