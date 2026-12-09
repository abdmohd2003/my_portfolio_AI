"use client";

import { useEffect } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="font-display text-4xl font-black text-ink">Something went wrong</h1>
      <p className="text-base text-ink-soft">An unexpected error occurred. Please try again.</p>
      <div className="flex gap-3">
        <button type="button" onClick={reset} className={buttonClasses({ size: "lg" })}>
          Try again
        </button>
        <Link href="/" className={buttonClasses({ variant: "secondary", size: "lg" })}>
          Back to home
        </Link>
      </div>
    </main>
  );
}