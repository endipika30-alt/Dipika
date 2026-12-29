// Not used now: the earlier drawings for the four services, kept in case they come back.
/** One simple drawing for each service, made for the very light blue background. */
const W = "var(--color-highlight)";
const S = "var(--color-soft)";
const D = "var(--color-paper)";
const M = "var(--color-mid)";

const box = { viewBox: "0 0 180 140", "aria-hidden": true } as const;

export function MegaphoneArt() {
  return (
    <svg {...box}>
      <path d="M46 88h26l10 42H58z" fill={M} />
      <path d="M22 48h42v44H22a16 16 0 0 1-16-16V64a16 16 0 0 1 16-16z" fill={S} />
      <path d="M60 48l66-34v112L60 92z" fill={W} />
      <ellipse cx="126" cy="70" rx="14" ry="56" fill={S} />
      <path d="M152 70h20M148 42l16-12M148 98l16 12" stroke={W} strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function BrowserArt() {
  return (
    <svg {...box}>
      <rect x="6" y="14" width="164" height="116" rx="14" fill={W} />
      <path d="M6 40V28a14 14 0 0 1 14-14h136a14 14 0 0 1 14 14v12z" fill={S} />
      <circle cx="24" cy="27" r="5" fill={D} />
      <circle cx="41" cy="27" r="5" fill={D} />
      <path d="M66 66L44 86l22 20M110 66l22 20-22 20M96 60L80 112" fill="none" stroke={D} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PenArt() {
  return (
    <svg {...box}>
      <path d="M12 118C30 30 96 6 166 24" fill="none" stroke={M} strokeWidth="6" strokeLinecap="round" />
      <rect x="2" y="106" width="22" height="22" rx="4" fill={W} />
      <rect x="154" y="12" width="22" height="22" rx="4" fill={W} />
      <g transform="translate(62 38) rotate(-45 40 40)">
        <path d="M40 0l26 50-12 26H26L14 50z" fill={W} />
        <path d="M40 0v44" stroke={D} strokeWidth="5" />
        <circle cx="40" cy="50" r="8" fill={D} />
        <rect x="22" y="80" width="36" height="22" rx="4" fill={S} />
      </g>
    </svg>
  );
}

export function ChatArt() {
  return (
    <svg {...box}>
      <path d="M22 10h84a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16H46L20 94V74a16 16 0 0 1-14-16V26a16 16 0 0 1 16-16z" fill={W} />
      <path d="M30 32h66M30 52h40" stroke={D} strokeWidth="7" strokeLinecap="round" />
      <path d="M84 56h74a16 16 0 0 1 16 16v28a16 16 0 0 1-14 16v18l-24-18H84a16 16 0 0 1-16-16V72a16 16 0 0 1 16-16z" fill={S} stroke="var(--color-pale)" strokeWidth="6" />
      <path d="M92 87l10 10 18-20M114 95l3 2 18-20" fill="none" stroke={D} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
