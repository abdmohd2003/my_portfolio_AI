/** Decorative chrome swooshes behind the hero. Hidden below lg. */
export function Swooshes() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      viewBox="0 0 1200 640"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="y2k-sw-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--swoosh-a0, #ffffff)" />
          <stop offset="0.48" stopColor="var(--swoosh-a1, #d6c5e2)" />
          <stop offset="0.52" stopColor="var(--swoosh-a2, #ab8fbf)" />
          <stop offset="1" stopColor="var(--swoosh-a3, #f3e8fa)" />
        </linearGradient>
        <linearGradient id="y2k-sw-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c084fc" stopOpacity="0" />
          <stop offset="0.5" stopColor="#c084fc" stopOpacity="0.75" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path
        d="M-40 520 C 240 380, 520 600, 820 430 S 1120 250, 1260 300 L1260 360 C1120 310, 1000 440, 820 520 S 260 680, -40 580 Z"
        fill="url(#y2k-sw-a)"
        opacity="0.55"
      />
      <path
        d="M-40 470 C 260 330, 560 560, 850 380 S 1130 200, 1260 240"
        fill="none"
        stroke="url(#y2k-sw-b)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
