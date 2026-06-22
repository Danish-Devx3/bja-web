import type { SVGProps } from "react";

/* All illustrations are original hand-built line-art. Strokes use currentColor
   (inherits the ink tone); accent colors are passed explicitly. */

type P = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ---- Hot-air balloon (accent colour configurable) ---- */
export function Balloon({
  tone = "var(--color-accent)",
  ...props
}: P & { tone?: string }) {
  return (
    <svg viewBox="0 0 80 120" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.8}>
        <path
          d="M40 6c16 0 27 12 27 28 0 14-12 26-20 34H33c-8-8-20-20-20-34C13 18 24 6 40 6Z"
          style={{ stroke: tone }}
        />
        <path d="M40 6c-9 0 -14 14 -14 31 0 13 5 26 9 31" style={{ stroke: tone }} />
        <path d="M40 6c9 0 14 14 14 31 0 13-5 26-9 31" style={{ stroke: tone }} />
        <path d="M27 6c0 22 0 44 6 62M53 6c0 22 0 44-6 62" style={{ stroke: tone }} />
        <path d="M33 68h14l-2 8H35l-2-8Z" />
        <path d="M35 76l4 14M45 76l-4 14" />
        <rect x="35" y="90" width="10" height="9" rx="1.5" />
      </g>
    </svg>
  );
}

/* ---- Sun with rays ---- */
export function Sun(props: P) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden {...props}>
      <g {...stroke}>
        <circle cx="40" cy="40" r="14" />
        <path d="M40 8v10M40 62v10M8 40h10M62 40h10M17 17l7 7M56 56l7 7M63 17l-7 7M24 56l-7 7" />
      </g>
    </svg>
  );
}

/* ---- Pine tree ---- */
export function Pine(props: P) {
  return (
    <svg viewBox="0 0 40 70" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.6}>
        <path d="M20 6 8 28h7L6 46h9L8 60h24l-7-14h9l-9-18h7L20 6Z" />
        <path d="M20 60v8" />
      </g>
    </svg>
  );
}

/* ---- Distant mountains ---- */
export function Mountains(props: P) {
  return (
    <svg viewBox="0 0 200 90" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.6}>
        <path d="M2 84 52 24l28 34 22-24 40 50" />
        <path d="M120 84 156 40l42 44" />
        <path d="M44 34l8 6 8-7M148 50l8 6 7-6" />
      </g>
    </svg>
  );
}

/* ---- Palm tree (for the “anywhere” vibe) ---- */
export function Palm(props: P) {
  return (
    <svg viewBox="0 0 70 90" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.6}>
        <path d="M34 30c0 24 2 40 6 56" />
        <path d="M34 30C24 18 12 18 4 24M34 30c-4-14-14-22-26-22M34 30c12-12 26-12 34-6M34 30c4-14 16-22 28-20M34 30c2-8 0-16-4-24" />
        <path d="M30 86h22" />
      </g>
    </svg>
  );
}

/* ---- Wide hero landscape: hills, sun, pines, winding road, balloon ---- */
export function HeroLandscape(props: P) {
  return (
    <svg viewBox="0 0 1200 380" aria-hidden preserveAspectRatio="xMidYMax meet" {...props}>
      <g {...stroke} strokeWidth={1.6}>
        {/* sun */}
        <g transform="translate(190 70)">
          <circle cx="0" cy="0" r="26" />
          <path d="M0 -44v14M0 30v14M-44 0h14M30 0h14M-31 -31l10 10M21 21l10 10M31 -31l-10 10M-21 21l-10 10" />
        </g>
        {/* far hills */}
        <path d="M0 210 C 180 150 320 250 520 200 S 900 150 1200 210" />
        {/* mid hills */}
        <path d="M0 270 C 220 220 420 300 700 250 S 1050 220 1200 268" opacity={0.8} />
        {/* pines cluster left */}
        <g transform="translate(120 196) scale(0.9)">
          <path d="M20 6 8 28h7L6 46h9L8 60h24l-7-14h9l-9-18h7L20 6ZM20 60v10" strokeWidth={1.4} />
        </g>
        <g transform="translate(70 214) scale(0.7)">
          <path d="M20 6 8 28h7L6 46h9L8 60h24l-7-14h9l-9-18h7L20 6ZM20 60v10" strokeWidth={1.4} />
        </g>
        {/* pines cluster right */}
        <g transform="translate(1000 188)">
          <path d="M20 6 8 28h7L6 46h9L8 60h24l-7-14h9l-9-18h7L20 6ZM20 60v10" strokeWidth={1.4} />
        </g>
        <g transform="translate(1050 206) scale(0.75)">
          <path d="M20 6 8 28h7L6 46h9L8 60h24l-7-14h9l-9-18h7L20 6ZM20 60v10" strokeWidth={1.4} />
        </g>
        {/* winding road */}
        <path d="M560 380 C 600 320 540 300 600 260 S 660 210 620 170" strokeWidth={1.8} />
        <path d="M660 380 C 700 318 760 304 700 262 S 660 214 700 172" strokeWidth={1.8} />
        <path
          d="M610 372 C 648 320 600 300 650 262 S 700 214 660 176"
          strokeDasharray="2 14"
          strokeWidth={2}
          opacity={0.7}
        />
        {/* small ground tufts */}
        <path d="M300 330c4-10 10-10 12 0M340 348c4-10 10-10 12 0M900 330c4-10 10-10 12 0M960 350c4-10 10-10 12 0" strokeWidth={1.2} opacity={0.7} />
      </g>
      {/* red balloon */}
      <g transform="translate(840 30)">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}>
          <path d="M40 6c16 0 27 12 27 28 0 14-12 26-20 34H33c-8-8-20-20-20-34C13 18 24 6 40 6Z" stroke="var(--color-accent)" />
          <path d="M40 6c-9 0-14 14-14 31 0 13 5 26 9 31M40 6c9 0 14 14 14 31 0 13-5 26-9 31M27 6c0 22 0 44 6 62M53 6c0 22 0 44-6 62" stroke="var(--color-accent)" />
          <path d="M33 68h14l-2 8H35l-2-8ZM35 76l4 14M45 76l-4 14" stroke="var(--color-ink)" />
          <rect x="35" y="90" width="10" height="9" rx="1.5" stroke="var(--color-ink)" />
        </g>
      </g>
    </svg>
  );
}

/* ---- Red map pin ---- */
export function Pin({
  tone = "var(--color-accent)",
  ...props
}: P & { tone?: string }) {
  return (
    <svg viewBox="0 0 28 36" aria-hidden {...props}>
      <path
        d="M14 2c6.6 0 12 5.2 12 11.6C26 22 14 34 14 34S2 22 2 13.6C2 7.2 7.4 2 14 2Z"
        fill={tone}
        stroke="var(--color-ink)"
        strokeWidth={1.4}
      />
      <circle cx="14" cy="13.5" r="4.2" fill="var(--paper-card)" stroke="var(--color-ink)" strokeWidth={1.2} />
    </svg>
  );
}

/* ---- Spot illustrations for the five pathways ---- */
export function Gate(props: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      <g {...stroke}>
        <path d="M22 86V34a28 28 0 0 1 56 0v52" />
        <path d="M36 86V40a14 14 0 0 1 28 0v46" />
        <path d="M50 26v60M22 60h56M22 48h28M50 48h28" strokeWidth={1.4} />
        <circle cx="50" cy="20" r="3" />
      </g>
    </svg>
  );
}

export function Magnifier(props: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      <g {...stroke}>
        <circle cx="44" cy="44" r="26" />
        <path d="M63 63 84 84" strokeWidth={2.6} />
        <path d="M34 44h20M34 52h14M34 36h16" strokeWidth={1.3} opacity={0.8} />
      </g>
    </svg>
  );
}

export function Envelopes(props: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      <g {...stroke}>
        <rect x="20" y="40" width="60" height="42" rx="3" />
        <path d="M20 44 50 64 80 44" />
        <path d="M30 30h50M38 20h42" strokeWidth={1.4} opacity={0.7} />
      </g>
    </svg>
  );
}

export function Telescope(props: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      <g {...stroke}>
        <path d="M24 56 70 34l8 16-46 22-8-16Z" />
        <path d="M70 34l10-6 6 12-10 6" />
        <path d="M40 70 30 92M52 64l8 24" />
        <circle cx="30" cy="60" r="3" />
      </g>
    </svg>
  );
}

export function Signpost(props: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      <g {...stroke}>
        <path d="M50 16v74" />
        <path d="M50 30h30l8 9-8 9H50ZM50 52H20l-8 9 8 9h30" />
        <path d="M40 90h20" strokeWidth={1.4} />
      </g>
    </svg>
  );
}

/* ---- Multicolour balloon for the big CTA ---- */
export function BalloonBig(props: P) {
  return (
    <svg viewBox="0 0 160 220" aria-hidden {...props}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}>
        <ellipse cx="80" cy="78" rx="58" ry="66" stroke="var(--color-ink)" />
        <path d="M80 12c-22 0-30 30-30 66 0 26 8 52 16 66M80 12c22 0 30 30 30 66 0 26-8 52-16 66" stroke="var(--color-ink)" />
        <path d="M44 20c-6 22-6 90 8 124M116 20c6 22 6 90-8 124" stroke="var(--color-ink)" />
        <path d="M28 60c12-8 92-8 104 0M24 96c14 8 98 8 112 0" stroke="var(--color-ink)" opacity={0.6} />
        {/* colour gores */}
        <path d="M50 24c-8 26-8 78 0 110" stroke="var(--color-accent)" opacity={0.85} />
        <path d="M80 12v132" stroke="var(--color-primary)" opacity={0.85} />
        <path d="M110 24c8 26 8 78 0 110" stroke="var(--color-gold)" opacity={0.9} />
        {/* basket */}
        <path d="M62 144l6 14h24l6-14" stroke="var(--color-ink)" />
        <path d="M68 158l4 22h16l4-22" stroke="var(--color-ink)" />
        <path d="M70 168h20M70 174h20" stroke="var(--color-ink)" strokeWidth={1.3} />
      </g>
    </svg>
  );
}

/* ---- Question jar: jar of coins + a hand dropping one in ---- */
export function QuestionJar(props: P) {
  return (
    <svg viewBox="0 0 160 200" aria-hidden {...props}>
      <g {...stroke}>
        {/* jar */}
        <path d="M44 84c0-6 4-10 10-10h52c6 0 10 4 10 10v86c0 8-6 14-14 14H58c-8 0-14-6-14-14V84Z" />
        <path d="M52 74V64c0-4 3-7 7-7h42c4 0 7 3 7 7v10" />
        {/* coins inside */}
        <g strokeWidth={1.5}>
          <ellipse cx="68" cy="150" rx="11" ry="5" />
          <ellipse cx="92" cy="158" rx="11" ry="5" />
          <ellipse cx="80" cy="166" rx="11" ry="5" />
          <ellipse cx="100" cy="148" rx="9" ry="4" />
          <text x="64" y="153" fontFamily="var(--font-serif)" fontSize="9" stroke="none" fill="currentColor">?</text>
        </g>
        {/* a falling coin with ? */}
        <g strokeWidth={1.6}>
          <ellipse cx="80" cy="58" rx="12" ry="5.5" />
          <text x="76" y="62" fontFamily="var(--font-serif)" fontSize="10" stroke="none" fill="currentColor">?</text>
        </g>
        {/* hand from top */}
        <g strokeWidth={1.6}>
          <path d="M58 18c8-2 16-2 24 1 6 2 14 3 20 8" />
          <path d="M64 22c0 8 2 14 8 18M74 20c2 8 4 12 8 16M84 22c2 6 4 10 8 14" />
        </g>
      </g>
    </svg>
  );
}

/* ---- Small leaf flourish ---- */
export function Leaf(props: P) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.5}>
        <path d="M8 32C8 16 24 8 34 6 32 22 20 32 8 32Z" />
        <path d="M8 32C16 24 24 18 32 12" />
      </g>
    </svg>
  );
}

/* ---- Compass / gauge for tracking ---- */
export function Compass(props: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      <g {...stroke}>
        <circle cx="50" cy="50" r="34" />
        <path d="M50 50 64 36 56 56 36 64 44 44Z" />
        <circle cx="50" cy="50" r="2.4" fill="currentColor" />
        <path d="M50 16v6M50 78v6M16 50h6M78 50h6" strokeWidth={1.4} />
      </g>
    </svg>
  );
}
