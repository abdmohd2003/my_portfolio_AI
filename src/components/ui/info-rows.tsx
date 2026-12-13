import type { ReactNode } from "react";

export type InfoRow = {
  label: string;
  value: ReactNode;
};

type InfoRowsProps = {
  rows: InfoRow[];
  className?: string;
};

/**
 * Label / value pairs on hairline rules. This is the site's only way of
 * showing facts, so nothing sits inside a raised card.
 */
export function InfoRows({ rows, className = "" }: InfoRowsProps) {
  return (
    <dl className={["border-t border-edge/45", className].join(" ")}>
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid gap-0.5 border-b border-edge/30 py-3 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
        >
          <dt className="font-mono text-[0.7rem] uppercase leading-6 tracking-[0.16em] text-ink-soft">
            {row.label}
          </dt>
          <dd className="text-sm leading-6 text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
