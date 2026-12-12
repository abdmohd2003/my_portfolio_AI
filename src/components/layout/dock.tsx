"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cpu, Folder, Home, Mail, Moon, ScrollText, Sparkles, Sun, UserRound } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getServerTheme, getTheme, setThemeWithBloom, subscribeTheme } from "@/components/theme/theme-preference";

// Always the home path, so the same dock works from project pages too.
const LINKS = [
  { id: "home", href: "/#home", label: "Home", Icon: Home },
  { id: "about", href: "/#about", label: "About", Icon: UserRound },
  { id: "skills", href: "/#skills", label: "Skills", Icon: Cpu },
  { id: "experience", href: "/#experience", label: "Experience", Icon: ScrollText },
  { id: "projects", href: "/#projects", label: "Projects", Icon: Folder },
  { id: "contact", href: "/#contact", label: "Contact", Icon: Mail },
];

/** How far the pointer's pull reaches, and how much a tile can grow. */
const REACH = 84;
const LIFT = 0.55;

function TileFace({ Icon, label }: { Icon: typeof Home; label: string }) {
  return (
    <>
      <span className="y2k-dock__icon" aria-hidden="true">
        <Icon />
      </span>
      <span className="y2k-dock__label" aria-hidden="true">
        {label}
      </span>
    </>
  );
}

/** Bottom dock: the site nav as icon tiles, with macOS-style magnification. */
export function Dock() {
  const dockRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const [section, setSection] = useState("home");

  // Which section crosses the reading band? On project pages it is Projects.
  useEffect(() => {
    if (pathname !== "/" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }
        const next = LINKS.find(({ id }) => visible.has(id))?.id;
        if (next) {
          setSection(next);
        }
      },
      // A slim band near the top third of the screen decides the active tile.
      { rootMargin: "-30% 0px -60% 0px" },
    );

    for (const { id } of LINKS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const dock = dockRef.current;
    if (!dock || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const tiles = Array.from(dock.querySelectorAll<HTMLElement>("[data-dock-tile]"));
    let centers: number[] = [];
    let frame = 0;

    const measure = () => {
      centers = tiles.map((tile) => {
        const rect = tile.getBoundingClientRect();
        return rect.left + rect.width / 2;
      });
    };

    const reset = () => {
      tiles.forEach((tile) => tile.style.removeProperty("--dock-scale"));
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || frame) {
        return;
      }
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        tiles.forEach((tile, index) => {
          const distance = (event.clientX - centers[index]) / REACH;
          tile.style.setProperty("--dock-scale", (1 + LIFT * Math.exp(-(distance ** 2))).toFixed(3));
        });
      });
    };

    dock.addEventListener("pointerenter", measure);
    dock.addEventListener("pointermove", onMove);
    dock.addEventListener("pointerleave", reset);
    window.addEventListener("resize", measure);
    return () => {
      dock.removeEventListener("pointerenter", measure);
      dock.removeEventListener("pointermove", onMove);
      dock.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", measure);
      window.cancelAnimationFrame(frame);
      reset();
    };
  }, []);

  const isDark = theme === "dark";
  const activeSection = pathname === "/" ? section : "projects";

  return (
    <div className="y2k-dock-wrap">
      <nav aria-label="Primary" className="y2k-dock" ref={dockRef}>
        {LINKS.map(({ id, href, label, Icon }) => (
          <Link
            key={id}
            href={href}
            data-dock-tile
            data-active={activeSection === id ? "true" : undefined}
            aria-current={activeSection === id ? "true" : undefined}
            className="y2k-dock__tile"
            aria-label={label}
          >
            <TileFace Icon={Icon} label={label} />
          </Link>
        ))}

        <span className="y2k-dock__divider" aria-hidden="true" />

        <button
          type="button"
          data-dock-tile
          className="y2k-dock__tile"
          aria-label="Open AI assistant"
          onClick={() => window.dispatchEvent(new Event("open-ai-chat"))}
        >
          <TileFace Icon={Sparkles} label="Ask AI" />
        </button>

        <span className="y2k-dock__divider" aria-hidden="true" />

        <button
          type="button"
          data-dock-tile
          className="y2k-dock__tile"
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          aria-pressed={isDark}
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            setThemeWithBloom(isDark ? "light" : "dark", {
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
            });
          }}
        >
          <span className="y2k-dock__icon" aria-hidden="true">
            <Sun className="y2k-theme-sun" />
            <Moon className="y2k-theme-moon" />
          </span>
          <span className="y2k-dock__label" aria-hidden="true">
            {isDark ? "Light" : "Dark"}
          </span>
        </button>
      </nav>
    </div>
  );
}
