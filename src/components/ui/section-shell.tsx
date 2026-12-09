import type { HTMLAttributes, ReactNode } from "react";
import { Rim } from "@/components/ui/rim";

type SectionShellProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function SectionShell({
  eyebrow,
  title,
  description,
  children,
  className = "",
  ...props
}: SectionShellProps) {
  return (
    <section className={["y2k-panel scroll-mt-28 md:scroll-mt-32", className].join(" ")} {...props}>
      {eyebrow ? <Rim label={eyebrow} /> : null}

      <div className="p-5 md:p-8">
        <div className="mb-8 max-w-3xl">
          <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink md:text-3xl">
            {title}
          </h2>
          {description ? <p className="mt-4 text-base leading-7 text-ink-soft">{description}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
