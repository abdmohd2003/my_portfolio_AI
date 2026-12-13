"use client";

import dynamic from "next/dynamic";
import {
  useCompactLayout,
  useIdleReady,
  usePageVisible,
  useReducedMotion,
  useWebGL,
} from "@/components/three/scene-hooks";

const AmbientScene = dynamic(() => import("@/components/three/ambient-scene"), { ssr: false });

/** Fixed, non-interactive WebGL environment behind the page content. */
export function AmbientStage() {
  const webgl = useWebGL();
  const pageVisible = usePageVisible();
  const reduced = useReducedMotion();
  const compact = useCompactLayout();
  // Backdrop is decorative: it waits for idle so it never delays the hero.
  const ready = useIdleReady(1400);

  // Phones keep the CSS orbs: a full 3D backdrop costs GPU time and battery there.
  if (!webgl || !ready || compact) {
    return null;
  }

  return (
    <div className="y2k-ambient" aria-hidden="true">
      <AmbientScene active={pageVisible} reduced={reduced} compact={compact} />
    </div>
  );
}
