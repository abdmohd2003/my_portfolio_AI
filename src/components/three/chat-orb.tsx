"use client";

import dynamic from "next/dynamic";
import { useCompactLayout, useReducedMotion, useWebGL } from "@/components/three/scene-hooks";

const ChatOrbScene = dynamic(() => import("@/components/three/chat-orb-scene"), { ssr: false });

/** Holographic assistant avatar. Falls back to the flat gel disc when WebGL is missing. */
export function ChatOrb({ busy }: { busy: boolean }) {
  const webgl = useWebGL();
  const reduced = useReducedMotion();
  // Phones use the flat gel disc, so the 3D engine never loads for a small avatar.
  const compact = useCompactLayout();

  return (
    <span className="y2k-chat-orb" aria-hidden="true">
      {webgl && !compact ? <ChatOrbScene busy={busy} reduced={reduced} /> : null}
    </span>
  );
}
