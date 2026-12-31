"use client";

import { Opening } from "@/components/layout/Art";
import b from "@/components/layout/Button.module.css";
import { Go } from "@/components/layout/Go";
import { Icon } from "@/components/layout/Icon";
import { clients } from "@/lib/clients";
import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import s from "./Work.module.css";

export function Work() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} className={s.section} aria-labelledby="work-title">
      <div className={base.wrap}>
        <Opening
          art="shop"
          chips={[["plane", "Travel"], ["health", "Healthcare"], ["car", "Car Care"], ["book", "Education"], ["heart", "Social Work"]]}
        >
          <p className={base.label}>My Work</p>
          <h1 id="work-title" className={base.title}>Businesses I Have Worked With</h1>
          <p className={base.lead}>
            From travel to healthcare, these are my clients. I have worked with them on Digital Marketing.
          </p>
        </Opening>
        <ul className={s.list}>
          {clients.map(({ name, icon, kind, text, site }) => (
            <li key={name} data-reveal data-pointer data-card>
              <div className={s.top}><i><Icon name={icon} /></i>{kind && <span>{kind}</span>}</div>
              <h2>{name}</h2>
              {text && <p>{text}</p>}
              <p className={s.service}><strong>My work:</strong> Digital Marketing</p>
              {site && (
                <a className={b.more} href={site} target="_blank" rel="noopener">
                  <span className={s.visit}>Visit Website<span className="sr-only"> of {name} (opens in a new tab)</span></span><Go />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
