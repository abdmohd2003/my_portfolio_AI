import type { HTMLAttributes, ReactNode } from "react";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "neutral" | "led";
};

const variantClasses = {
  primary: "y2k-chip--blue",
  secondary: "",
  neutral: "",
  led: "y2k-chip--led",
};

export function Badge({ children, className = "", variant = "primary", ...props }: BadgeProps) {
  return (
    <span className={["y2k-chip", variantClasses[variant], className].join(" ")} {...props}>
      {children}
    </span>
  );
}
