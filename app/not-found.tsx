import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="font-display text-5xl font-black text-ink">404</h1>
      <p className="text-base text-ink-soft">The page you are looking for does not exist.</p>
      <Link href="/" className={buttonClasses({ size: "lg" })}>
        Back to home
      </Link>
    </main>
  );
}