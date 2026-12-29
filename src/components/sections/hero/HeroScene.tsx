import s from "./HeroBanner.module.css";

const TEXT = "#274245";
const INK = "#274245";
const SAPLING = "#dfd6ae";
const SAPLING_DARK = "#c4b985";
const SAPLING_DEEP = "#b3a566";
const GREY = "#a9babb";
const PAPER = "#ffffff";
const GREY_DARK = "#5b7a7d";

const stripes = Array.from({ length: 8 }, (_, i) => i);

// Flower garland: two swags hanging across the shop window.
const garland = Array.from({ length: 25 }, (_, i) => {
  const t = (i % 12) / 12;
  return { x: 188 + i * 11, y: Math.round(276 + 30 * 4 * t * (1 - t)) };
});

/** Illustration: a phone that is also a shop. Decorative text is hidden from screen readers. */
export function HeroScene() {
  return (
    <svg
      viewBox="0 0 640 700"
      role="img"
      aria-label="A phone dressed as a small shop, with an awning, stocked shelves, a search bar and customer messages arriving"
    >
      <defs>
        <linearGradient id="hero-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1ecd8" />
          <stop offset="1" stopColor="#e6dfc0" />
        </linearGradient>
        <clipPath id="hero-screen">
          <rect x="176" y="46" width="288" height="700" rx="34" />
        </clipPath>
      </defs>

      <g data-depth="-8">
        <circle className={s.sun} cx="320" cy="380" r="292" fill="url(#hero-sun)" />
      </g>

      {/* Phone */}
      <g className={s.rise}>
        <rect x="176" y="38" width="328" height="720" rx="48" fill="#3a5b5f" />
        <rect x="160" y="30" width="328" height="720" rx="48" fill={INK} />
        <rect x="164" y="34" width="320" height="720" rx="45" fill="none" stroke={PAPER} strokeWidth="3" />
        <g clipPath="url(#hero-screen)">
          <rect x="176" y="46" width="288" height="700" fill={PAPER} />
          <rect x="176" y="46" width="288" height="150" fill={SAPLING} />
          <rect x="176" y="232" width="288" height="36" fill="#e6ebeb" />
          {/* Shelves */}
          <g fill="#f6f2e1">
            <rect x="176" y="384" width="288" height="96" />
            <rect x="176" y="496" width="288" height="96" />
          </g>
          <g fill="#3a5b5f">
            <rect x="176" y="480" width="288" height="14" />
            <rect x="176" y="592" width="288" height="14" />
          </g>
          <g fill="#274245">
            <rect x="176" y="490" width="288" height="5" />
            <rect x="176" y="602" width="288" height="5" />
          </g>
          {/* Shelf one: jar, handbag, sneaker box */}
          <rect x="202" y="418" width="52" height="62" rx="10" fill={GREY} />
          <path d="M238 418h6a10 10 0 0 1 10 10v42a10 10 0 0 1-10 10h-6z" fill="#8fa3a5" />
          <rect x="206" y="404" width="44" height="16" rx="4" fill={INK} />
          <rect x="202" y="438" width="52" height="22" fill={PAPER} />
          <path d="M296 432c0-34 48-34 48 0" fill="none" stroke={INK} strokeWidth="7" />
          <path d="M282 430h76l8 50h-92z" fill={SAPLING} />
          <path d="M344 430h14l8 50h-18z" fill={SAPLING_DARK} />
          <circle cx="320" cy="450" r="6" fill={PAPER} />
          <rect x="386" y="438" width="62" height="42" fill="#3a5b5f" />
          <rect x="382" y="426" width="70" height="16" rx="3" fill={INK} />
          <rect x="400" y="454" width="34" height="12" fill={PAPER} />
          {/* Shelf two: folded cloth, lamp, cup */}
          <rect x="198" y="570" width="78" height="22" rx="8" fill={SAPLING} />
          <rect x="202" y="549" width="70" height="22" rx="8" fill={PAPER} />
          <rect x="198" y="528" width="74" height="22" rx="8" fill="#3a5b5f" />
          <path d="M310 540l12-30h36l12 30z" fill={GREY} />
          <path d="M352 510h6l12 30h-12z" fill="#8fa3a5" />
          <path d="M336 540h8v44h16v8h-40v-8h16z" fill={INK} />
          <path d="M436 556c22-6 22 26-2 24" fill="none" stroke={INK} strokeWidth="6" />
          <path d="M396 546h42v32a14 14 0 0 1-14 14h-14a14 14 0 0 1-14-14z" fill="#ffffff" />
          <path d="M396 556h42v10h-42z" fill={SAPLING} />
          {/* Counter */}
          <rect x="176" y="624" width="288" height="90" fill={SAPLING} />
          <rect x="176" y="616" width="288" height="14" fill={INK} />
          <rect x="222" y="646" width="196" height="42" rx="21" fill={PAPER} />
          <text x="320" y="674.5" textAnchor="middle" fontSize="22" fontWeight="700" fill={TEXT}>Order now</text>
          {/* Window search bar */}
          <rect x="188" y="326" width="212" height="46" rx="23" fill="#ffffff" stroke={INK} strokeWidth="3" />
          <circle cx="211" cy="347" r="8" fill="none" stroke={SAPLING_DEEP} strokeWidth="4" />
          <path d="M217 353l7 7" stroke={SAPLING_DEEP} strokeWidth="4" strokeLinecap="round" />
          <text data-search x="234" y="357" fontSize="21" fontWeight="500" fill={TEXT}>shop near me</text>
        </g>
        <rect x="280" y="58" width="80" height="16" rx="8" fill={INK} />
        <text x="320" y="138" textAnchor="middle" fontSize="39" fontWeight="700" fill={TEXT}>Your shop</text>
        {garland.map((g, i) => (
          <circle key={i} cx={g.x} cy={g.y} r="8.5" fill={i % 2 ? SAPLING : INK} />
        ))}
      </g>

      {/* Awning */}
      <g className={s.awning}>
        <path d="M176 262h288v22H176z" fill={INK} opacity=".16" />
        {stripes.map((i) => (
          <path
            key={i}
            d={`M${148 + i * 43} 166h43L${170 + i * 50} 244a25 25 0 0 1-50 0z`}
            fill={i % 2 ? "#ffffff" : SAPLING}
          />
        ))}
        {stripes.map((i) => (
          <path
            key={i}
            d={`M${120 + i * 50} 244h50a25 25 0 0 1-50 0z`}
            fill={i % 2 ? "#e6ebeb" : SAPLING_DARK}
          />
        ))}
        <rect x="142" y="156" width="356" height="14" rx="7" fill={INK} />
      </g>

      {/* Customer messages */}
      <g data-depth="16">
        <g className={s.pop} style={{ animationDelay: "1.1s" }}>
          <g data-float>
            <path d="M426 316h184a22 22 0 0 1 22 22v34a22 22 0 0 1-22 22H442l-26 20 4-29a22 22 0 0 1-16-20v-27a22 22 0 0 1 22-22z" fill="#ffffff" stroke={INK} strokeWidth="3" />
            <text x="426" y="363" fontSize="22" fontWeight="600" fill={TEXT}>Is this in stock?</text>
          </g>
        </g>
      </g>
      <g data-depth="24">
        <g className={s.pop} style={{ animationDelay: "1.6s" }}>
          <g data-float>
            <path d="M414 428h176a22 22 0 0 1 22 22v28a22 22 0 0 1-14 20l2 20-26-10H414a22 22 0 0 1-22-22v-36a22 22 0 0 1 22-22z" fill={INK} stroke={PAPER} strokeWidth="3" />
            <text x="414" y="474" fontSize="22" fontWeight="600" fill={PAPER}>Yes, order here</text>
          </g>
        </g>
      </g>

      {/* Megaphone */}
      <g data-depth="20">
        <g className={s.pop} style={{ animationDelay: ".9s" }}>
          <g data-float>
            <g transform="rotate(-14 100 440)">
              <path d="M150 470l10 56h-32l-14-56z" fill={INK} />
              <path d="M160 414a30 30 0 0 1 0 60l-38 4v-68z" fill={SAPLING} />
              <path d="M126 408v72L30 520V368z" fill="#ffffff" />
              <path d="M126 446v34L30 520v-62z" fill="#e6ebeb" />
              <ellipse cx="30" cy="444" rx="20" ry="76" fill={INK} />
              <ellipse cx="33" cy="444" rx="11" ry="54" fill={SAPLING} />
              <circle cx="32" cy="444" r="12" fill={PAPER} />
            </g>
          </g>
        </g>
      </g>

      {/* Growing plant, rooted at the shop door */}
      <g className={s.grow}>
        <g transform="translate(113.2 128) scale(.8)">
        <path d="M566 640c0-40-4-60 2-96" fill="none" stroke="#3a5b5f" strokeWidth="7" strokeLinecap="round" />
        <path d="M566 620c-46 4-60-22-62-44 36-2 60 14 62 44z" fill={GREY_DARK} />
        <path d="M566 600c4-34 28-46 58-44 0 30-22 48-58 44z" fill="#3a5b5f" />
        <path d="M568 560c-24-14-24-40-8-56 20 14 24 36 8 56z" fill={GREY_DARK} />
        </g>
      </g>
      <path d="M520 632h92l-12 68h-68z" fill={SAPLING} />
      <path d="M584 632h28l-12 68h-22z" fill={SAPLING_DARK} />
      <rect x="512" y="622" width="108" height="18" rx="5" fill={INK} />

      {/* Click */}
      <g data-depth="30">
        <g className={s.pop} style={{ animationDelay: "2s" }}>
          <path d="M388 662l8 62 15-15 14 26 13-7-13-25 21-3z" transform="translate(8 -36)" fill="#ffffff" stroke={TEXT} strokeWidth="5" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}
