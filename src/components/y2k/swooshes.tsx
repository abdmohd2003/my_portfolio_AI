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
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.48" stopColor="#c5d1e2" />
          <stop offset="0.52" stopColor="#8fa2bf" />
          <stop offset="1" stopColor="#e8f0fa" />
        </linearGradient>
        <linearGradient id="y2k-sw-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5fd0ff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#5fd0ff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#1d63df" stopOpacity="0.2" />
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
