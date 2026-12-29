import type { CSSProperties, ReactNode } from "react";
import s from "./Services.module.css";

const D = "var(--color-deep)";
const M = "var(--color-mid)";
const W = "var(--color-highlight)";

const stem = (top: number) => (
  <path data-part d={`M120 224C116 ${200 - (200 - top) / 3} 124 ${top + 30} 120 ${top}`} fill="none" stroke={D} strokeWidth="7" strokeLinecap="round" />
);
const leafL = (y: number, k = 1) => (
  <path data-part d="M0 0C-50 4-66-24-66-48-28-50-2-32 0 0z" transform={`translate(120 ${y}) scale(${k})`} fill={M} />
);
const leafR = (y: number, k = 1) => (
  <path data-part d="M0 0C50 4 66-24 66-48 28-50 2-32 0 0z" transform={`translate(120 ${y}) scale(${k})`} fill={D} />
);

/** top is where the plant ends, so a small plant leaves no gap above it on phones. */
function Pot({ top, children }: { top: number; children: ReactNode }) {
  return (
    <svg
      className={s.plant}
      viewBox={`40 ${top} 160 ${312 - top}`}
      style={{ "--top": top / 160 } as CSSProperties}
      aria-hidden="true"
      data-grow
    >
      {children}
      <path d="M72 228h96l-13 78H85z" fill={W} />
      <path d="M140 228h28l-13 78h-22z" fill="var(--color-soft)" />
      <rect x="62" y="214" width="116" height="22" rx="6" fill={D} />
      <path d="M40 309h160" stroke={D} strokeWidth="6" />
    </svg>
  );
}

/** One plant in four stages, one above each service: a seed, a sprout, a full plant, a flower. */
export const SeedArt = () => (
  <Pot top={172}><path data-part d="M96 208c0-22 22-34 48-30 2 24-20 40-48 30z" fill={D} /></Pot>
);

export const SproutArt = () => (
  <Pot top={124}>{stem(160)}{leafL(172, 0.7)}{leafR(164, 0.7)}</Pot>
);

export const PlantArt = () => (
  <Pot top={62}>{stem(92)}{leafL(202, 0.85)}{leafR(180)}{leafL(146)}{leafR(118, 0.8)}{leafL(96, 0.6)}</Pot>
);

export const FlowerArt = () => (
  <Pot top={0}>
    {stem(66)}{leafL(204)}{leafR(184, 1.1)}{leafL(150, 1.1)}{leafR(128)}
    <g data-part>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="120" cy="26" rx="15" ry="22" fill={W} transform={`rotate(${a} 120 52)`} />
      ))}
      <circle cx="120" cy="52" r="15" fill={D} />
    </g>
  </Pot>
);
