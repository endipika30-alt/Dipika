import type { ReactNode } from "react";
import s from "./SectionArt.module.css";

/**
 * One growing sales graph per section, each a different design.
 * Inside a section that uses useSectionMotion (or <Moving>), each data-part grows up
 * from its base and a data-draw line draws itself while scrolling.
 * The graphs are only pictures, they show no real figures.
 */
const D = "var(--color-deep)";
const M = "var(--color-mid)";
const W = "var(--color-highlight)";
const S = "var(--color-soft)";
const L = "var(--color-sand)";
const P = "var(--color-paper)";

function Art({ children, ground = D }: { children: ReactNode; ground?: string }) {
  return (
    <svg className={s.art} viewBox="0 0 420 300" aria-hidden="true" data-grow>
      {children}
      <path d="M0 296h420" stroke={ground} strokeWidth="6" />
    </svg>
  );
}

/** My Mission: an area chart that keeps climbing. */
export function AreaGraphArt() {
  return (
    <Art>
      <path data-part d="M20 293V206C80 196 104 150 158 154S236 104 282 98 350 62 392 28V293z" fill={S} />
      <path data-part d="M20 293V252C84 250 112 214 166 216S248 178 296 172 352 140 392 118V293z" fill={W} />
      <path data-draw pathLength={1} d="M20 206C80 196 104 150 158 154S236 104 282 98 350 62 392 28" fill="none" stroke={D} strokeWidth="9" strokeLinecap="round" />
      <circle data-part cx="158" cy="154" r="11" fill={D} />
      <circle data-part cx="282" cy="98" r="11" fill={D} />
      <circle data-part cx="392" cy="28" r="15" fill={D} />
    </Art>
  );
}

const points = [[84, 178], [138, 142], [190, 158], [242, 104], [292, 116], [342, 58]];

/** Why Choose Me: a line graph on a board. */
export function LineGraphArt() {
  return (
    <Art>
      <path data-part d="M136 220 110 293M284 220l26 73" stroke={D} strokeWidth="9" strokeLinecap="round" />
      <g data-part>
        <rect x="42" y="18" width="336" height="206" rx="16" fill="var(--color-pale)" stroke={D} strokeWidth="8" />
        <path d="M70 68h280M70 112h280M70 156h280" stroke={L} strokeWidth="4" strokeLinecap="round" />
      </g>
      <path
        data-draw
        pathLength={1}
        d={`M${points.map((p) => p.join(" ")).join("L")}`}
        fill="none"
        stroke={W}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map(([x, y]) => (
        <circle key={x} data-part cx={x} cy={y} r="10" fill={D} />
      ))}
    </Art>
  );
}

const shops = [70, 118, 170, 226];

/** Who Can Work With Me: a bar graph where every bar is a shop. */
export function ShopGraphArt() {
  return (
    <Art>
      {shops.map((h, i) => {
        const x = 14 + i * 104;
        const y = 293 - h;
        return (
          <g key={h} data-part>
            <rect x={x} y={y} width="80" height={h} fill={i % 2 ? W : L} />
            {shops.slice(0, i).map((_, k) => (
              <path key={k} d={`M${x + 16} ${y + 36 + k * 44}h18v22h-18zM${x + 46} ${y + 36 + k * 44}h18v22h-18z`} fill={P} />
            ))}
            <rect x={x + 28} y="257" width="24" height="36" rx="3" fill={D} />
            {[0, 1, 2, 3].map((k) => (
              <path key={k} d={`M${x - 6 + k * 23} ${y}h23v14a11.5 11.5 0 0 1-23 0z`} fill={k % 2 ? S : M} />
            ))}
            <rect x={x - 10} y={y - 8} width="100" height="11" rx="5" fill={D} />
          </g>
        );
      })}
    </Art>
  );
}

/** Ready to Grow: bars and a rising arrow, drawn for the blue band. */
export function SalesGraphArt() {
  return (
    <Art ground={P}>
      <g data-part>
        <path d="M34 236v-10a18 18 0 0 1 36 0v10" fill="none" stroke={D} strokeWidth="6" />
        <path d="M18 232h68l6 61H12z" fill={P} />
        <path d="M70 232h16l6 61H74z" fill={S} />
      </g>
      {[62, 100, 142, 190].map((h, i) => (
        <g key={h} data-part>
          <rect x={118 + i * 76} y={293 - h} width="52" height={h} fill={i === 3 ? P : L} />
          <rect x={154 + i * 76} y={293 - h} width="16" height={h} fill={S} />
        </g>
      ))}
      <path data-draw pathLength={1} d="M52 178C150 172 268 128 352 44" fill="none" stroke={D} strokeWidth="10" strokeLinecap="round" />
      <path data-part d="M326 32 376 18 364 70z" fill={D} stroke={D} strokeWidth="6" strokeLinejoin="round" />
    </Art>
  );
}

/** Contact: stacks of coins getting taller. */
export function CoinGraphArt() {
  return (
    <Art>
      {[2, 4, 7, 11].map((n, i) => (
        <g key={n} data-part>
          {Array.from({ length: n }, (_, k) => (
            <g key={k}>
              <rect x={14 + i * 104} y={270 - k * 25} width="80" height="23" rx="9" fill={i === 3 ? W : S} />
              <path d={`M${76 + i * 104} ${270 - k * 25}h9a9 9 0 0 1 9 9v5a9 9 0 0 1-9 9h-9z`} fill={i === 3 ? D : M} />
            </g>
          ))}
        </g>
      ))}
    </Art>
  );
}

/** Blog: a laptop showing a graph on its way up. */
export function LaptopGraphArt() {
  return (
    <Art>
      <g data-part>
        <rect x="64" y="38" width="292" height="214" rx="18" fill={D} />
        <rect x="80" y="54" width="260" height="184" rx="6" fill="var(--color-pale)" />
        <path d="M24 252h372l-14 32a14 14 0 0 1-13 9H51a14 14 0 0 1-13-9z" fill={M} />
        <path d="M172 252h76l-6 14h-64z" fill={D} />
      </g>
      {[34, 56, 82, 112, 146].map((h, i) => (
        <rect key={h} data-part x={102 + i * 46} y={238 - h} width="32" height={h} fill={i === 4 ? W : S} />
      ))}
    </Art>
  );
}
