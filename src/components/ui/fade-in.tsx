import type { ReactNode } from "react";

type FadeInProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

/** Hero wrapper with a short CSS entrance. The content is always in the HTML. */
export function FadeIn({ id, className, children }: FadeInProps) {
  return (
    <section id={id} className={["y2k-fade-in", className].join(" ")}>
      {children}
    </section>
  );
}
