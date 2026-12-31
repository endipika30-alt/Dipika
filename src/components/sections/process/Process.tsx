"use client";

import type { ReactNode } from "react";
import { Opening } from "@/components/layout/Art";
import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import s from "./Process.module.css";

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

/** One plant, four stages: a seed, a sprout, a full plant, a plant in flower. */
const steps: { title: string; text: string; plant: ReactNode }[] = [
  {
    title: "Understand Your Business",
    text: "I learn about your brand, services, target audience, and goals.",
    plant: <path data-part d="M96 208c0-22 22-34 48-30 2 24-20 40-48 30z" fill={D} />,
  },
  {
    title: "Plan the Strategy",
    text: "Create a customized digital roadmap according to your requirements.",
    plant: <>{stem(160)}{leafL(172, 0.7)}{leafR(164, 0.7)}</>,
  },
  {
    title: "Create & Implement",
    text: "Bring the strategy to life through marketing, web development, and automation.",
    plant: <>{stem(92)}{leafL(202, 0.85)}{leafR(180)}{leafL(146)}{leafR(118, 0.8)}{leafL(96, 0.6)}</>,
  },
  {
    title: "Optimize & Grow",
    text: "Monitor performance, improve strategies, and focus on sustainable growth.",
    plant: (
      <>
        {stem(66)}{leafL(204)}{leafR(184, 1.1)}{leafL(150, 1.1)}{leafR(128)}
        <g data-part>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx="120" cy="26" rx="15" ry="22" fill={W} transform={`rotate(${a} 120 52)`} />
          ))}
          <circle cx="120" cy="52" r="15" fill={D} />
        </g>
      </>
    ),
  },
];

export function Plant({ step, className }: { step: number; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 310" aria-hidden="true" data-grow>
      {steps[step].plant}
      <path d="M72 228h96l-13 78H85z" fill={W} />
      <path d="M140 228h28l-13 78h-22z" fill="var(--color-soft)" />
      <rect x="62" y="214" width="116" height="22" rx="6" fill={D} />
    </svg>
  );
}

export function Process() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} id="process" className={`${base.panel} ${s.section}`} aria-labelledby="process-title">
      <div className={base.wrap}>
        <Opening
          art="clipboard"
          chips={[["talk", "Understand"], ["pen", "Plan"], ["rocket", "Create"], ["target", "Improve"]]}
        >
          <p className={base.label}>My Work Process</p>
          <h1 id="process-title" className={base.title}>Turning Your Ideas Into Digital Success</h1>
          <p className={base.lead}>
            This is how I plan and manage Digital Marketing Services for your business, from the first conversation to regular improvement.
          </p>
        </Opening>
        <ol className={s.steps}>
          {steps.map(({ title, text }, i) => (
            <li key={title}>
              <Plant step={i} className={s.plant} />
              <div className={s.copy}>
                <h2><span>{i + 1}. </span>{title}</h2>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
