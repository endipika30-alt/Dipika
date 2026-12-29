"use client";

import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import { ShopGraphArt } from "../shared/SectionArt";
import art from "../shared/SectionArt.module.css";
import s from "./Audience.module.css";

const audience = [
  "Startups & Entrepreneurs",
  "Small & Medium Businesses",
  "E-commerce Brands",
  "Healthcare & Clinics",
  "Real Estate Businesses",
  "Personal Brands & Influencers",
  "Service-Based Businesses",
];

export function Audience() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} id="who" className={s.audience} aria-labelledby="who-title">
      <div className={base.wrap}>
        <div className={art.row}>
          <div>
            <p className={base.label}>Who Can Work With Me?</p>
            <h2 id="who-title" className={base.title}>Digital Solutions for Every Business</h2>
            <p className={base.lead}>
              I help different types of businesses establish and strengthen their digital presence.
            </p>
          </div>
          <ShopGraphArt />
        </div>
        {/* Shop signs hanging from a rail */}
        <ul className={s.signs}>
          {audience.map((name) => (
            <li key={name}><span>{name}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
