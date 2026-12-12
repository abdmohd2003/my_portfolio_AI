"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { GROUP_COLORS } from "@/components/three/skill-colors";
import {
  hasWebGL,
  useCompactLayout,
  useElementActive,
  usePageVisible,
  useReducedMotion,
} from "@/components/three/scene-hooks";
import { skillGroups } from "@/content/portfolio";
import { useTheme } from "@/components/theme/use-theme";

const SkillsScene = dynamic(() => import("@/components/three/skills-scene"), { ssr: false });

/**
 * Spatial skill map. Purely decorative: every skill also stays in the chip list
 * below, so the canvas is hidden from assistive tech and from small screens.
 */
export function SkillsStage() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [webgl] = useState(() => (typeof window === "undefined" ? true : hasWebGL()));
  // The map is far below the fold: build its textures only when it is close.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const element = hostRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const inView = useElementActive(hostRef);
  const pageVisible = usePageVisible();
  const reduced = useReducedMotion();
  const compact = useCompactLayout();
  const theme = useTheme();

  if (!webgl) {
    return null;
  }

  return (
    <div className="mb-2 hidden md:block">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-1" aria-hidden="true">
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {skillGroups.map((group, index) => (
            <li
              key={group.title}
              className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink-soft"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: GROUP_COLORS[index % GROUP_COLORS.length] }}
              />
              {group.title}
            </li>
          ))}
        </ul>
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink-soft">
          {hovered ? (
            <>
              <span className="text-cobalt-deep">NODE</span> / {hovered.toUpperCase()}
            </>
          ) : (
            <>
              <span className="text-cobalt-deep">SKILL MAP</span> / HOVER TO INSPECT
            </>
          )}
        </p>
      </div>

      <div ref={hostRef} className="y2k-stage y2k-stage--map relative h-[320px] w-full">
        <span className="y2k-dither pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        {mounted ? (
          <SkillsScene
            key={theme}
            active={inView && pageVisible}
            reduced={reduced}
            compact={compact}
            dark={theme === "dark"}
            onHover={setHovered}
          />
        ) : null}
      </div>
    </div>
  );
}
