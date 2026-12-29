"use client";

import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import s from "./Process.module.css";

const D = "var(--color-deep)";
const M = "var(--color-mid)";
const W = "var(--color-highlight)";

const heights = [70, 122, 184, 256];

const steps = [
  {
    title: "Understand Your Business",
    text: "I learn about your brand, services, target audience, and goals.",
  },
  {
    title: "Plan the Strategy",
    text: "Create a customized digital roadmap according to your requirements.",
  },
  {
    title: "Create & Implement",
    text: "Bring the strategy to life through marketing, web development, and automation.",
  },
  {
    title: "Optimize & Grow",
    text: "Monitor performance, improve strategies, and focus on sustainable growth.",
  },
];

/** A graph that gains one taller bar at every step. It shows no real figures. */
function StepGraph({ step }: { step: number }) {
  return (
    <svg className={s.graph} viewBox="0 0 240 310" aria-hidden="true" data-grow>
      {heights.slice(0, step + 1).map((h, i) => (
        <g key={h} data-part>
          <rect x={16 + i * 54} y={310 - h} width="44" height={h} fill={i === step ? W : "var(--color-soft)"} />
          <rect x={46 + i * 54} y={310 - h} width="14" height={h} fill={i === step ? D : M} />
        </g>
      ))}
    </svg>
  );
}

export function Process() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} id="process" className={s.process} aria-labelledby="process-title">
      <div className={base.wrap}>
        <p className={base.label}>My Work Process</p>
        <h2 id="process-title" className={base.title}>Turning Your Ideas Into Digital Success</h2>
        <ol className={s.steps}>
          {steps.map(({ title, text }, i) => (
            <li key={title}>
              <StepGraph step={i} />
              <div className={s.copy}>
                <h3><span>{i + 1}. </span>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
