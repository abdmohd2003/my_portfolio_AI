export type Theme = "light" | "dark";

const STORAGE_KEY = "portfolio:theme";

const listeners = new Set<() => void>();

/** Runs before first paint, so a dark visitor never sees a white flash. */
export const themeInitScript = `(function(){try{var s=localStorage.getItem("${STORAGE_KEY}");var t=s==="dark"||s==="light"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var r=document.documentElement;r.dataset.theme=t;r.style.colorScheme=t;}catch(e){}})();`;

function readTheme(): Theme {
  if (typeof document === "undefined") {
    return "light";
  }
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function getTheme(): Theme {
  return readTheme();
}

export function getServerTheme(): Theme {
  return "light";
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Switch theme with a bloom: the new palette grows as a circle from the
 * switch, over the old page. Falls back to an instant swap.
 */
export function setThemeWithBloom(next: Theme, origin?: { x: number; y: number }): void {
  const doc = document as unknown as {
    startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> };
  };
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!doc.startViewTransition || calm) {
    setTheme(next);
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight;
  // Reach the farthest corner from the switch.
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  // The pixel cat is painted live during a transition, so hide it to stop a double.
  const root = document.documentElement;
  root.dataset.themeSwitching = "";
  const transition = doc.startViewTransition(() => setTheme(next));

  transition.finished
    .catch(() => {
      // A skipped transition still ends.
    })
    .finally(() => {
      delete root.dataset.themeSwitching;
    });

  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 620,
          easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      // A skipped transition still leaves the new theme applied.
    });
}

export function setTheme(next: Theme): void {
  const root = document.documentElement;
  root.dataset.theme = next;
  root.style.colorScheme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
  listeners.forEach((listener) => listener());
}
