"use client";

import { useEffect, useRef } from "react";
import {
  KITTEN_PX,
  KITTEN_PX_COMPACT,
  KITTEN_STEP_MS,
  kittenBrain,
  kittenPointer,
  kittenSpriteCell,
} from "@/components/kitten/kitten-behavior";

type KittenSpriteProps = {
  active: boolean;
  reduced: boolean;
  compact: boolean;
};

/**
 * The pixel cat. It is one fixed div with a sprite sheet as its background, so
 * it costs no GPU context and the browser only repaints 4 small state changes
 * a second. The layer never receives pointer events.
 */
export default function KittenSprite({ active, reduced, compact }: KittenSpriteProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const size = compact ? KITTEN_PX_COMPACT : KITTEN_PX;
    const pad = size / 2;
    kittenBrain.place(window.innerWidth, window.innerHeight, pad);

    const paint = () => {
      const cell = kittenSpriteCell(kittenBrain.sprite, kittenBrain.frame);
      // Percent positions keep the sprite sharp at any CSS pixel size.
      element.style.transform = `translate3d(${Math.round(kittenBrain.x)}px, ${Math.round(
        kittenBrain.y,
      )}px, 0)`;
      element.style.backgroundPosition = `${(cell[0] / 7) * 100}% ${(cell[1] / 3) * 100}%`;
      element.dataset.ready = "true";
    };

    paint();

    // Reduced motion: show the resting cat, but never chase the pointer.
    if (reduced) {
      return;
    }

    let raf = 0;
    let previous = performance.now();
    let carry = 0;

    const loop = (now: number) => {
      carry += Math.min(now - previous, 500);
      previous = now;

      while (carry >= KITTEN_STEP_MS) {
        carry -= KITTEN_STEP_MS;
        kittenBrain.tick({
          width: window.innerWidth,
          height: window.innerHeight,
          pointerX: kittenPointer.seen ? kittenPointer.x : kittenBrain.x,
          pointerY: kittenPointer.seen ? kittenPointer.y : kittenBrain.y,
          anchored: compact,
        });
      }

      paint();
      raf = requestAnimationFrame(loop);
    };

    if (active) {
      raf = requestAnimationFrame(loop);
    } else {
      paint();
    }

    return () => cancelAnimationFrame(raf);
  }, [active, reduced, compact]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="y2k-oneko"
      data-kitten-sprite
      style={{
        // The layer is inert; the companion listens on window for taps.
        pointerEvents: "none",
      }}
    />
  );
}
