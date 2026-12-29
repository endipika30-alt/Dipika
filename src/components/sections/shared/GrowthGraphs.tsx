import s from "./GrowthGraphs.module.css";

/**
 * Two sales growth graphs, each drawn wide for computers and shorter for phones.
 * They are only pictures and show no real figures.
 */
const D = "var(--color-deep)";
const M = "var(--color-mid)";
const W = "var(--color-highlight)";
const S = "var(--color-soft)";

const sizes = [
  { width: 1600, name: s.wide },
  { width: 760, name: s.narrow },
];

/** My Services: bars that get taller, with an arrow above them. */
export function BarGraph() {
  return sizes.map(({ width, name }) => {
    const bars = width > 1000 ? 8 : 5;
    const gap = width / bars;
    const lineY = (x: number) => 318 - 90 * (x / width) - 170 * (x / width) ** 2;
    const from = gap * 0.3;
    const to = width - gap * 0.45;
    const middle = (from + to) / 2;
    const angle = (Math.atan2(-90 - (340 * to) / width, width) * 180) / Math.PI;
    // The control point that keeps the drawn curve exactly on lineY.
    const bend = 2 * lineY(middle) - (lineY(from) + lineY(to)) / 2;
    return (
      <svg key={name} className={name} viewBox={`0 0 ${width} 406`} aria-hidden="true" data-grow>
        {Array.from({ length: bars }, (_, i) => {
          const x = gap * (i + 0.5);
          const y = Math.round(lineY(x) + 46);
          const blue = i % 2 === 1 || i === bars - 1;
          return (
            <g key={i} data-part>
              <rect x={x - 50} y={y} width="100" height={400 - y} fill={blue ? W : S} />
              <rect x={x + 20} y={y} width="30" height={400 - y} fill={blue ? D : M} />
            </g>
          );
        })}
        <path data-draw pathLength={1} d={`M${from} ${lineY(from)}Q${middle} ${bend} ${to} ${lineY(to)}`} fill="none" stroke={D} strokeWidth="11" />
        <circle data-part cx={from} cy={lineY(from)} r="15" fill={D} />
        <path data-part d="M-6-24 42 0-6 24z" transform={`translate(${to} ${lineY(to)}) rotate(${angle})`} fill={D} stroke={D} strokeWidth="8" strokeLinejoin="round" />
        <path d={`M0 403h${width}`} stroke={D} strokeWidth="6" />
      </svg>
    );
  });
}

/** Why Choose Me: one blue line that climbs, with a point at every rise. */
const line = [[30, 352], [200, 300], [330, 324], [600, 226], [740, 252], [1000, 148], [1130, 176], [1400, 78], [1530, 38]];

export function LineGraph() {
  return sizes.map(({ width, name }) => {
    const points = line.map(([x, y]) => [Math.round((x * width) / 1600), y]);
    const [end, before] = [points[8], points[7]];
    return (
      <svg key={name} className={name} viewBox={`0 0 ${width} 406`} aria-hidden="true" data-grow>
        <path d={`M0 100h${width}M0 200h${width}M0 300h${width}`} stroke="var(--color-sand)" strokeWidth="4" />
        {[1, 3, 5, 7].map((i) => (
          <path key={i} data-part d={`M${points[i][0]} 400V${points[i][1]}`} stroke={S} strokeWidth="6" strokeDasharray="4 14" strokeLinecap="round" />
        ))}
        <path data-draw pathLength={1} d={`M${points.map((p) => p.join(" ")).join("L")}`} fill="none" stroke={W} strokeWidth="13" strokeLinejoin="round" />
        {[1, 3, 5, 7].map((i) => (
          <circle key={i} data-part cx={points[i][0]} cy={points[i][1]} r="19" fill="var(--color-paper)" stroke={D} strokeWidth="10" />
        ))}
        <path
          data-part
          d="M-4-26 44 0-4 26z"
          transform={`translate(${end[0]} ${end[1]}) rotate(${(Math.atan2(end[1] - before[1], end[0] - before[0]) * 180) / Math.PI})`}
          fill={W}
          stroke={W}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path d={`M0 403h${width}`} stroke={D} strokeWidth="6" />
      </svg>
    );
  });
}
