"use client";

import { useState } from "react";

/**
 * CSS-only, Flash-style preloader. The fade-out is a CSS animation that ends in
 * `visibility: hidden`; we unmount on animationend (ignoring bubbled events from
 * the loading-bar child) or when the visitor clicks to skip.
 * Rendered in the root layout, so it only plays on a full page load.
 */
export function BootScreen() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      className="y2k-boot"
      aria-label="Loading portfolio. Press to skip."
      onClick={() => setVisible(false)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) {
          setVisible(false);
        }
      }}
    >
      <span className="y2k-boot-title" aria-hidden="true">
        PORTFOLIO.EXE<span className="y2k-boot-cursor">_</span>
      </span>
      <span className="y2k-boot-track" aria-hidden="true">
        <span className="y2k-boot-fill" />
      </span>
      <span className="y2k-boot-hint" aria-hidden="true">
        Click to skip
      </span>
    </button>
  );
}
