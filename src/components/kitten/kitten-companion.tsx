"use client";

import { Cat } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { kittenBrain, trackKittenPointer } from "@/components/kitten/kitten-behavior";
import {
  getKittenPreference,
  getServerKittenPreference,
  setKittenPreference,
  subscribeKittenPreference,
} from "@/components/kitten/kitten-preference";
import KittenSprite from "@/components/kitten/kitten-sprite";
import { useCompactLayout, usePageVisible, useReducedMotion } from "@/components/three/scene-hooks";

/**
 * Oneko-style pixel cat overlay.
 *
 * It is a plain fixed div, so it never takes pointer events. Taps near the cat
 * are detected from one passive window listener; the cat then scratches.
 */
export function KittenCompanion() {
  const reduced = useReducedMotion();
  const compact = useCompactLayout();
  const pageVisible = usePageVisible();
  const enabled = useSyncExternalStore(
    subscribeKittenPreference,
    getKittenPreference,
    getServerKittenPreference,
  );

  useEffect(() => {
    if (!enabled || compact) {
      return;
    }
    return trackKittenPointer();
  }, [enabled, compact]);

  // Passive pet detection: the cat layer never receives pointer events.
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const reach = compact ? 22 : 30;

    const onDown = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("[data-kitten-toggle]")) {
        return;
      }
      const dx = event.clientX - kittenBrain.x;
      const dy = event.clientY - kittenBrain.y;
      if (Math.hypot(dx, dy) < reach) {
        kittenBrain.pet();
      }
    };

    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, [enabled, compact]);

  return (
    <>
      {enabled ? (
        <div className="pointer-events-none fixed inset-0 z-30" aria-hidden="true">
          <KittenSprite active={pageVisible} reduced={reduced} compact={compact} />
        </div>
      ) : null}

      <button
        type="button"
        data-kitten-toggle
        onClick={() => setKittenPreference(!enabled)}
        aria-pressed={enabled}
        aria-label={enabled ? "Turn off the kitten companion" : "Turn on the kitten companion"}
        className="y2k-kitten-toggle y2k-stepped fixed bottom-24 left-4 z-40 lg:bottom-6 lg:left-6"
      >
        <Cat className="h-4 w-4" aria-hidden="true" />
        {/* On a phone the text would cover page content, so only the icon shows. */}
        <span className="hidden sm:inline">{enabled ? "Kitten on" : "Kitten off"}</span>
      </button>
    </>
  );
}
