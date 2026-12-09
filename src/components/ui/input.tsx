import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function Input({ className = "", label, ...props }: InputProps) {
  return (
    <label className="block w-full text-sm text-ink-soft">
      {label ? (
        <span className="mb-2 block font-mono text-sm uppercase tracking-[0.14em] text-ink-soft">{label}</span>
      ) : null}
      <input className={["y2k-field h-12 px-4 text-base", className].join(" ")} {...props} />
    </label>
  );
}
