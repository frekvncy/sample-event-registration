// Hand-drawn doodles from DESIGN.md: 1.5px stroke, no fill, colour from `currentColor`.
// Each path uses pathLength=1 so CSS can draw it in with stroke-dashoffset.

type Props = { className?: string };

const svgProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function Star({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 40 40" className={`doodle ${className}`} {...svgProps}>
      <path pathLength={1} d="M20 4c.6 5 1.4 11.2 2.4 12.6 1.3 1.6 7.6 2.3 13.2 3.3-5.4 1.2-11.6 2-12.9 3.6-1.2 1.6-2 7.6-2.8 12.5-.7-5-1.6-11-2.9-12.6-1.4-1.6-7.4-2.4-13-3.4 5.5-1 11.6-1.8 13-3.4C18.3 15 19.3 9 20 4Z" />
    </svg>
  );
}

export function Crown({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 64 40" className={`doodle ${className}`} {...svgProps}>
      <path pathLength={1} d="M8 33c9-1.2 33-1.6 48-.4M9 32 5 9l14 12 13-17 12 17 15-11-4 22" />
    </svg>
  );
}

export function Underline({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 240 20" preserveAspectRatio="none" className={`doodle ${className}`} {...svgProps}>
      <path pathLength={1} d="M4 12c40-6 92-8 150-6 30 1 56 3 82 6M20 16c50-4 120-5 186-2" />
    </svg>
  );
}

export function Bubble({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 220 120" preserveAspectRatio="none" className={`doodle ${className}`} {...svgProps}>
      <path pathLength={1} d="M64 104C30 98 6 80 8 56 10 26 52 8 112 8c58 0 100 18 100 48 0 30-42 50-100 50-10 0-20-1-30-2L52 116l12-12Z" />
    </svg>
  );
}

export function Smiley({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 48 48" className={`doodle ${className}`} {...svgProps}>
      <path pathLength={1} d="M24 4c12 0 20 9 20 20s-9 20-20 20S4 35 4 23 13 4 24 4ZM14 16l6 6M20 16l-6 6M28 16l6 6M34 16l-6 6M15 32c5 4 13 4 18-1" />
    </svg>
  );
}

/** Heading text with a hand-drawn underline beneath it (not text-decoration). */
export function Scribbled({ children }: { children: React.ReactNode }) {
  return (
    <span className="scribble">
      {children}
      <Underline className="scribble__line" />
    </span>
  );
}
