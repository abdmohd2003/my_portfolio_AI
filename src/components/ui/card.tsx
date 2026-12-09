import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  /** Opt in to the lift + cobalt border hover treatment. */
  interactive?: boolean;
};

export function Card({ className = "", children, interactive = false, ...props }: CardProps) {
  return (
    <div className={["y2k-card", interactive ? "y2k-card-hover" : "", className].join(" ")} {...props}>
      {children}
    </div>
  );
}
