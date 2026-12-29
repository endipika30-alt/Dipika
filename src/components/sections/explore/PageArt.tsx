/** Drawings for the two pages that have none of their own. */
const box = { viewBox: "0 0 176 140", "aria-hidden": true } as const;

export function BlogArt() {
  return (
    <svg {...box}>
      <rect x="14" y="6" width="112" height="130" rx="12" fill="var(--color-sand)" />
      <path d="M26 6h12v130H26a12 12 0 0 1-12-12V18A12 12 0 0 1 26 6z" fill="var(--color-highlight)" />
      <rect x="52" y="22" width="60" height="38" rx="6" fill="var(--color-paper)" />
      <path d="M58 60l16-20 12 13 8-8 14 15z" fill="var(--color-soft)" />
      <path d="M54 80h56M54 98h40M54 116h26" stroke="var(--color-deep)" strokeWidth="6" strokeLinecap="round" />
      <g transform="translate(98 134) rotate(-48)">
        <path d="M0 0l20-10v20z" fill="var(--color-sand)" />
        <path d="M0 0l8-4v8z" fill="var(--color-deep)" />
        <path d="M20-10h62v20H20z" fill="var(--color-highlight)" />
        <path d="M82-10h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-8z" fill="var(--color-deep)" />
      </g>
    </svg>
  );
}

export function LetterArt() {
  return (
    <svg {...box}>
      <path d="M10 62l70-52 70 52v62a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12z" fill="var(--color-deep)" />
      <rect x="28" y="22" width="104" height="90" rx="8" fill="var(--color-sand)" />
      <path d="M46 44h68M46 62h44" stroke="var(--color-highlight)" strokeWidth="7" strokeLinecap="round" />
      <path d="M10 64l70 46 70-46v60a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12z" fill="var(--color-highlight)" />
      <path d="M13 131l53-30 14 9 14-9 53 30a12 12 0 0 1-9 5H22a12 12 0 0 1-9-5z" fill="var(--color-soft)" />
    </svg>
  );
}
