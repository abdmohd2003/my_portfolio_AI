"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";

type MagneticLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

const MAX_X = 4;
const MAX_Y = 3;

/**
 * Link with a small magnetic pull. Pointer-only and motion-safe:
 * touch screens and reduced-motion visitors get the plain button.
 */
export function MagneticLink({ href, className = "", children }: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  function handleMove(event: React.PointerEvent<HTMLAnchorElement>) {
    const element = ref.current;
    if (!element || event.pointerType !== "mouse") {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = element.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    element.style.transform = `translate3d(${offsetX * MAX_X}px, ${offsetY * MAX_Y}px, 0)`;
  }

  function reset() {
    if (ref.current) {
      ref.current.style.transform = "";
    }
  }

  return (
    <Link
      ref={ref}
      href={href}
      className={`y2k-magnetic ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </Link>
  );
}
