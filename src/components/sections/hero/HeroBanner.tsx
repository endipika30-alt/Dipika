"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { animateHero } from "./animateHero";
import { HeroScene } from "./HeroScene";
import s from "./HeroBanner.module.css";

const services = [
  "Digital Marketing",
  "Website Development",
  "Website Designing",
  "WhatsApp API Solutions",
];

export function HeroBanner() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => (root.current ? animateHero(root.current) : undefined), {
    scope: root,
  });

  return (
    <section
      ref={root}
      id="top"
      className={s.hero}
      aria-labelledby="hero-title"
    >
      <div className={s.inner}>
        <div className={s.copy}>
          <p className={s.label}>DIGITAL MARKETING &amp; WEB SOLUTIONS</p>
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
            From digital marketing and website development to WhatsApp API integration, I provide
            complete digital solutions to take your business to the next level.
          </p>
          <div className={s.actions}>
            <a className={s.primary} href="#contact">Get Started</a>
            <a className={s.secondary} href="#services">Explore My Services</a>
          </div>
          <p className={s.partner}>Your Growth Partner in the Digital World.</p>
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
