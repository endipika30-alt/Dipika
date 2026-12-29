"use client";

import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import s from "./Process.module.css";

const D = "var(--color-deep)";
const W = "var(--color-highlight)";
const S = "var(--color-soft)";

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

/**
 * One line graph, 1600 wide, cut into four slices of 400, one per step.
 * Side by side the slices join into a single rising line. It shows no real figures.
 */
const line = [[30, 352], [200, 300], [330, 324], [600, 226], [740, 252], [1000, 148], [1130, 176], [1400, 78], [1530, 34]];

/** Height of the line at x, so each slice starts where the one before it ended. */
function lineY(x: number) {
  const i = Math.max(1, line.findIndex(([px]) => px >= x));
  const [[x1, y1], [x2, y2]] = [line[i - 1], line[i]];
  return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
}

function GraphSlice({ step }: { step: number }) {
  const left = step * 400;
  const from = Math.max(left, 30);
  const to = Math.min(left + 400, 1530);
  const between = line.filter(([x]) => x > from && x < to);
  const path = [[from, lineY(from)], ...between, [to, lineY(to)]].map((point) => point.join(" ")).join("L");
  const x = left + 200;
  return (
    <svg className={s.graph} viewBox={`${left} 0 400 400`} aria-hidden="true" data-grow>
      <path d={`M${left} 100h400M${left} 200h400M${left} 300h400`} stroke="var(--color-sand)" strokeWidth="4" />
      <path data-part d={`M${x} 400V${lineY(x)}`} stroke={S} strokeWidth="6" strokeDasharray="4 14" strokeLinecap="round" />
      <path data-draw={step} pathLength={1} d={`M${path}`} fill="none" stroke={W} strokeWidth="14" strokeLinejoin="round" />
      <circle data-part cx={x} cy={lineY(x)} r="20" fill="var(--color-paper)" stroke={D} strokeWidth="10" />
      {step === 3 && (
        <path
          data-part
          d="M-4-26 44 0-4 26z"
          transform={`translate(1530 34) rotate(${(Math.atan2(34 - 78, 130) * 180) / Math.PI})`}
          fill={W}
          stroke={W}
          strokeWidth="8"
          strokeLinejoin="round"
        />
      )}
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
              <GraphSlice step={i} />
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
