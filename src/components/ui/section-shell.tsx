import type { HTMLAttributes, ReactNode } from "react";
import { Rim } from "@/components/ui/rim";

type SectionShellProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  /** Two-digit index shown before the eyebrow (e.g. "02"). */
  index?: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function SectionShell({
  eyebrow,
  index,
  title,
  description,
  children,
  className = "",
  ...props
}: SectionShellProps) {
  return (
    <section className={["y2k-panel scroll-mt-28 md:scroll-mt-32", className].join(" ")} {...props}>
      {eyebrow ? <Rim label={eyebrow} /> : null}

      <div className="p-5 md:p-8 lg:p-10">
        <div className="mb-8 grid gap-4 border-t border-edge/45 pt-5 md:mb-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:items-end md:gap-10">
          <div className="min-w-0">
            {eyebrow ? (
              <p className="y2k-kicker flex items-center gap-2">
                {index ? <span className="text-cobalt-deep">{index}</span> : null}
                {index ? <span aria-hidden="true">/</span> : null}
                <span>{eyebrow}</span>
              </p>
            ) : null}
            <h2 className="mt-3 font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl md:text-[2rem]">
              {title}
            </h2>
          </div>
          {description ? (
            <p className="max-w-md text-sm leading-7 text-ink-soft md:text-[0.95rem]">{description}</p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
