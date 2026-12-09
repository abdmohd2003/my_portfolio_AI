import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

// primary -> cobalt gel, secondary -> silver chrome, ghost -> flat
const variantClasses: Record<ButtonVariant, string> = {
  primary: "y2k-btn--gel",
  secondary: "y2k-btn--chrome",
  ghost: "y2k-btn--flat",
};

// Every size keeps the tap target at 44px or taller.
const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-11 px-5 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-sm",
};

/** Class string for styling links (or anything else) like a button. */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return ["y2k-btn", variantClasses[variant], sizeClasses[size], className].join(" ");
}

export function Button({ className = "", variant = "primary", size = "md", ...props }: ButtonProps) {
  return <button className={buttonClasses({ variant, size, className })} {...props} />;
}
