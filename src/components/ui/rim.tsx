type RimProps = {
  label: string;
  className?: string;
};

/** Chrome title strip for the top of a .y2k-panel: LED, label, decorative signal bars. */
export function Rim({ label, className = "" }: RimProps) {
  return (
    <div className={["y2k-rim", className].join(" ")}>
      <span className="y2k-led" aria-hidden="true" />
      <span>{label}</span>
      <span className="y2k-rim-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}
