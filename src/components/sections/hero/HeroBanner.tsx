"use client";

import Link from "next/link";
import { useMotion } from "../shared/useMotion";
import { HeroScene } from "./HeroScene";
import s from "./HeroBanner.module.css";

const services = [
  "Digital Marketing",
  "Website Development",
  "Website Designing",
  "WhatsApp API Solutions",
];

const loadMotion = () => import("./animateHero").then((m) => m.animateHero);

export function HeroBanner() {
  const root = useMotion<HTMLElement>(loadMotion);

  return (
    <section
      ref={root}
      id="top"
      className={s.hero}
      aria-labelledby="hero-title"
    >
      <div className={s.inner}>
        <div className={s.copy}>
          <p className={s.label}>Digital Marketing &amp; Web Solutions</p>
          <h1 id="hero-title" className={s.title}>
            <span className={s.line}><span>Let&rsquo;s Grow </span></span>
            <span className={s.line}><span>Your Business </span></span>
            <span className={s.line}><span>Digitally!</span></span>
          </h1>
          <p className={s.tagline}>
            Smart Digital Marketing. Creative Web Design. Powerful Online Growth.
          </p>
          <p className={s.text}>
            Hi, I&rsquo;m Dipika, a Digital Marketer passionate about helping businesses build a
            strong online presence, reach the right audience, generate quality leads, and grow
            their brand digitally.
          </p>
          <p className={s.text}>
            From Digital Marketing and Website Development to WhatsApp API Integration, I provide
            complete digital solutions to take your business to the next level.
          </p>
          <div className={s.actions}>
            <Link className={s.primary} href="/contact">Get Started</Link>
            <Link className={s.secondary} href="/services">Explore My Services</Link>
          </div>
          <p className={s.partner}>Your Growth Partner In The Digital World.</p>
        </div>
        <div className={s.scene}>
          <HeroScene />
        </div>
      </div>
      <ul className={s.services} aria-label="Services">
        {services.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}
