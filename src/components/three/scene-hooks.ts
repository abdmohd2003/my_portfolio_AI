"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";

let webglSupport: boolean | undefined;

/** Detects WebGL once per session and releases the probe context. */
export function hasWebGL(): boolean {
  if (webglSupport !== undefined) {
    return webglSupport;
  }
  if (typeof document === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    webglSupport = Boolean(context);
    if (context) {
      context.getExtension("WEBGL_lose_context")?.loseContext();
    }
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

const noopSubscribe = () => () => {};

/** Client-only WebGL check. The server snapshot is false, so markup stays static. */
export function useWebGL(): boolean {
  return useSyncExternalStore(noopSubscribe, hasWebGL, () => false);
}

function subscribeToQuery(query: string) {
  return (onChange: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  };
}

function useMediaQuery(query: string): boolean {
  const subscribe = useMemo(() => subscribeToQuery(query), [query]);
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

export function useCompactLayout(): boolean {
  return useMediaQuery("(max-width: 767px)");
}

/** Pauses rendering when the document is hidden (background tab, lock screen). */
export function usePageVisible(): boolean {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onChange = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  return visible;
}

/**
 * Page scroll progress (0 at the top, 1 at the bottom), tracked in a ref so the
 * render loop can read it without a React re-render. Replaces GSAP ScrollTrigger.
 */
export function useScrollProgress(): RefObject<number> {
  const progress = useRef(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return progress;
}

/**
 * Progress of one element travelling past the top of the viewport.
 * 0 = its top is at the viewport top, 1 = its bottom is there.
 */
export function useElementScrollProgress(selector: string): RefObject<number> {
  const progress = useRef(0);

  useEffect(() => {
    const element = document.querySelector<HTMLElement>(selector);
    if (!element) {
      return;
    }

    let frame = 0;

    const measure = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const height = rect.height || 1;
      progress.current = Math.min(1, Math.max(0, -rect.top / height));
    };
    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [selector]);

  return progress;
}

/** Stops the render loop while an element is scrolled out of view. */
export function useElementActive(ref: RefObject<HTMLElement | null>): boolean {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "160px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return active;
}

/** Waits for a free main thread slot, with a hard cap so the scene never stalls. */
export function useIdleReady(timeout: number): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window.requestIdleCallback !== "function") {
      // Safari has no idle callback: use a short delay so hydration goes first.
      const timer = window.setTimeout(() => setReady(true), 150);
      return () => window.clearTimeout(timer);
    }
    const idle = window.requestIdleCallback(() => setReady(true), { timeout });
    return () => window.cancelIdleCallback(idle);
  }, [timeout]);

  return ready;
}
