"use client";

import { useEffect } from "react";

/**
 * Scrolls to the URL hash after a client-side navigation to "/#section".
 * The router lands on the page before its sections exist, so the browser's own
 * hash scroll can miss; this runs once the home page is mounted.
 */
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) {
      return;
    }
    const target = document.getElementById(id);
    if (!target) {
      return;
    }
    const frame = window.requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return null;
}
