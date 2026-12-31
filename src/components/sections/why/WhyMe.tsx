"use client";

import type { ReactNode } from "react";
import { Opening } from "@/components/layout/Art";
import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import s from "./WhyMe.module.css";

const D = "var(--color-deep)";
const S = "var(--color-sand)";
const P = "var(--color-paper)";

const reasons: { title: string; text: string; art: ReactNode }[] = [
  {
    title: "Customized Strategies",
    text: "Solutions designed according to your business goals.",
    art: (
      <>
        <circle cx="56" cy="64" r="44" fill={S} />
        <circle cx="56" cy="64" r="28" fill={P} />
        <circle cx="56" cy="64" r="13" fill={D} />
        <path d="M56 64l40-40" stroke={D} strokeWidth="6" strokeLinecap="round" />
        <path d="M90 30V12l16-8v18h14l-10 14H96z" fill={D} />
      </>
    ),
  },
  {
    title: "Creative Approach",
    text: "Unique ideas to make your brand stand out.",
    art: (
      <>
        <path d="M60 6a40 40 0 0 0-24 72c5 4 6 8 6 14h36c0-6 1-10 6-14A40 40 0 0 0 60 6z" fill={S} />
        <path d="M48 90V62l-10-12M72 90V62l10-12M48 62h24" fill="none" stroke={D} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="40" y="92" width="40" height="10" rx="4" fill={D} />
        <path d="M46 106h28a14 10 0 0 1-28 0z" fill={D} />
      </>
    ),
  },
  {
    title: "Result-Oriented Mindset",
    text: "Focus on leads, engagement, and business growth.",
    art: (
      <>
        <rect x="8" y="76" width="24" height="36" rx="5" fill={S} />
        <rect x="42" y="56" width="24" height="56" rx="5" fill={S} />
        <rect x="76" y="34" width="24" height="78" rx="5" fill={D} />
        <path d="M12 54l30-26 16 10 34-28" fill="none" stroke={D} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M80 4h20v20z" fill={D} />
      </>
    ),
  },
  {
    title: "Complete Digital Solutions",
    text: "Marketing, websites, and automation under one roof.",
    art: (
      <>
        <rect x="18" y="52" width="84" height="60" fill={S} />
        <rect x="58" y="72" width="28" height="40" fill={D} />
        <rect x="28" y="72" width="22" height="20" fill={P} />
        <path d="M20 16h80l14 28H6z" fill={D} />
        <path d="M38 16h22v28H30zM80 16h20l14 28H88z" fill={P} />
        <path d="M6 44h27a13 13 0 0 1-27 0zM60 44h27a13 13 0 0 1-27 0z" fill={D} />
        <path d="M33 44h27a13 13 0 0 1-27 0zM87 44h27a13 13 0 0 1-27 0z" fill={S} />
      </>
    ),
  },
  {
    title: "Transparent Communication",
    text: "Clear processes and professional support.",
    art: (
      <>
        <path d="M16 10h62a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12H40L22 78V62h-6A12 12 0 0 1 4 50V22a12 12 0 0 1 12-12z" fill={S} />
        <path d="M20 28h52M20 44h34" stroke={D} strokeWidth="6" strokeLinecap="round" />
        <path d="M56 54h48a12 12 0 0 1 12 12v20a12 12 0 0 1-12 12h-2v16L84 98H56a12 12 0 0 1-12-12V66a12 12 0 0 1 12-12z" fill={D} />
        <path d="M66 76l10 9 18-18" fill="none" stroke={P} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "Dedicated Support",
    text: "Focused attention on your business requirements.",
    art: (
      <>
        <circle cx="60" cy="62" r="34" fill={S} />
        <path d="M18 66v-8a42 42 0 0 1 84 0v8" fill="none" stroke={D} strokeWidth="7" />
        <rect x="8" y="58" width="22" height="34" rx="9" fill={D} />
        <rect x="90" y="58" width="22" height="34" rx="9" fill={D} />
        <path d="M100 90c0 14-12 18-28 18" fill="none" stroke={D} strokeWidth="6" />
        <circle cx="68" cy="108" r="7" fill={D} />
        <path d="M46 68c6 10 22 10 28 0" fill="none" stroke={D} strokeWidth="6" strokeLinecap="round" />
      </>
    ),
  },
];

export function WhyMe() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} id="why" className={s.section} aria-labelledby="why-title">
      <div className={base.wrap}>
        <Opening
          art="target"
          chips={[["pen", "Fresh Ideas"], ["flag", "Clear Goals"], ["talk", "Simple Words"], ["user", "One Person"], ["check", "Honest Advice"]]}
        >
          <p className={base.label}>Why Choose Me?</p>
          <h1 id="why-title" className={base.title}>Why Work With Dipika?</h1>
          <p className={base.lead}>
            Your business deserves more than just an online presence. It deserves a strategy that
            delivers value.
          </p>
        </Opening>
        <ul className={s.list}>
          {reasons.map(({ title, text, art }) => (
            <li key={title} data-reveal data-pointer data-card>
              <svg viewBox="0 0 120 120" aria-hidden="true">{art}</svg>
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
