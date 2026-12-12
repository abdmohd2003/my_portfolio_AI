"use client";

import { useRef, type ReactNode } from "react";

type TiltCardProps = {
  className?: string;
  children: ReactNode;
};

const MAX_TILT = 5;

/**
 * Depth treatment for cards: a small, damped tilt plus a light sheen that follows
 * the pointer. The card content, links and hit areas are unchanged.
 */
export function TiltCard({ className = "", children }: TiltCardProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    const host = hostRef.current;
    if (!host || event.pointerType !== "mouse") {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = host.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    host.style.setProperty("--tilt-y", `${(x - 0.5) * MAX_TILT * 2}deg`);
    host.style.setProperty("--tilt-x", `${(0.5 - y) * MAX_TILT * 2}deg`);
    host.style.setProperty("--sheen-x", `${x * 100}%`);
    host.style.setProperty("--sheen-y", `${y * 100}%`);
  }

  function reset() {
    const host = hostRef.current;
    if (!host) {
      return;
    }
    host.style.setProperty("--tilt-y", "0deg");
    host.style.setProperty("--tilt-x", "0deg");
  }

  return (
    <div ref={hostRef} className={`y2k-tilt ${className}`} onPointerMove={handleMove} onPointerLeave={reset}>
      <div className="y2k-tilt__body">
        <span className="y2k-tilt__sheen" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
