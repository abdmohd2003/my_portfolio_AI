"use client";

import Link from "next/link";
import { Cpu, Folder, Home, Mail, ScrollText, Sparkles, UserRound } from "lucide-react";
import { useEffect, useRef } from "react";

// Always the home path, so the same dock works from project pages too.
const LINKS = [
  { href: "/#home", label: "Home", Icon: Home },
  { href: "/#about", label: "About", Icon: UserRound },
  { href: "/#skills", label: "Skills", Icon: Cpu },
  { href: "/#experience", label: "Experience", Icon: ScrollText },
  { href: "/#projects", label: "Projects", Icon: Folder },
  { href: "/#contact", label: "Contact", Icon: Mail },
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

  return (
    <div className="y2k-dock-wrap">
      <nav aria-label="Primary" className="y2k-dock" ref={dockRef}>
        {LINKS.map(({ href, label, Icon }) => (
          <Link key={href} href={href} data-dock-tile className="y2k-dock__tile" aria-label={label}>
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
      </nav>
    </div>
  );
}
