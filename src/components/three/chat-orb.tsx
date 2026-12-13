"use client";

import dynamic from "next/dynamic";
import { useCompactLayout, useReducedMotion, useWebGL } from "@/components/three/scene-hooks";

const ChatOrbScene = dynamic(() => import("@/components/three/chat-orb-scene"), { ssr: false });

/** Holographic assistant avatar. Falls back to the flat gel disc when WebGL is missing. */
export function ChatOrb({ busy }: { busy: boolean }) {
  const webgl = useWebGL();
  const reduced = useReducedMotion();
  // A phone renders the same orb, at a lower pixel density.
  const compact = useCompactLayout();

  return (
    <span className="y2k-chat-orb" aria-hidden="true">
      {webgl ? <ChatOrbScene busy={busy} reduced={reduced} compact={compact} /> : null}
    </span>
  );
}
