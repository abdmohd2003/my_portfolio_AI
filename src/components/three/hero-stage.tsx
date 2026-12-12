"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import {
  useCompactLayout,
  useElementActive,
  useIdleReady,
  usePageVisible,
  useReducedMotion,
  useWebGL,
} from "@/components/three/scene-hooks";

const HeroScene = dynamic(() => import("@/components/three/hero-scene"), { ssr: false });

export function HeroStage() {
  const hostRef = useRef<HTMLDivElement>(null);
  const webgl = useWebGL();
  // Three.js arrives after the page is interactive, in the first free slot.
  const ready = useIdleReady(600);

  const inView = useElementActive(hostRef);
  const pageVisible = usePageVisible();
  const reduced = useReducedMotion();
  const compact = useCompactLayout();

  const active = inView && pageVisible;

  return (
    <div ref={hostRef} className="y2k-stage relative h-[300px] w-full sm:h-[360px] lg:h-[440px]">
      {webgl && ready ? (
        <HeroScene active={active} reduced={reduced} compact={compact} />
      ) : (
        <div className="y2k-orb-fallback" aria-hidden="true" />
      )}

      <p className="y2k-stage-caption">
        <span className="text-cobalt-deep">LIVE</span> / WEBGL ORBITAL UNIT
      </p>
    </div>
  );
}
