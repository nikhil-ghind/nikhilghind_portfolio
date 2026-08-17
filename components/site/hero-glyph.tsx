/**
 * The hero's technical diagram — concentric circles, a rotated square, and
 * axis ticks, rotating on a slow 24s loop.
 *
 * Geometry, opacity and timing are ported from the source site. Position is
 * not: the source pins this to the right, but we place it left by preference.
 * It therefore sits *behind* the headline — the Container that follows is also
 * positioned, so it paints on top and the text stays fully legible.
 *
 * Non-interactive so it never intercepts clicks or text selection.
 */
export function HeroGlyph() {
  return (
    <div
      className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 select-none opacity-[0.15] lg:block lg:left-16"
      aria-hidden
    >
      <svg
        width="340"
        height="340"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.25"
        className="animate-spin-slow text-fg"
      >
        <circle cx="50" cy="50" r="45" strokeDasharray="0.5 2" />
        <circle cx="50" cy="50" r="32" />
        <circle cx="50" cy="50" r="28" strokeDasharray="2 1" opacity="0.5" />
        <rect
          x="27.37"
          y="27.37"
          width="45.25"
          height="45.25"
          transform="rotate(45 50 50)"
        />
        <path
          d="M 50 2 L 50 98 M 2 50 L 98 50"
          strokeDasharray="0.5 1.5"
          opacity="0.6"
        />
        <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.2" />
        <circle cx="50" cy="5" r="1" fill="currentColor" />
        <circle cx="50" cy="95" r="1" fill="currentColor" />
        <circle cx="5" cy="50" r="1" fill="currentColor" />
        <circle cx="95" cy="50" r="1" fill="currentColor" />
      </svg>
    </div>
  );
}
