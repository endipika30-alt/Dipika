"use client";

import Image from "next/image";
import { site } from "@/lib/site";
import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import s from "./About.module.css";

const mission = "To make digital growth simple, effective, and accessible for every business.";

export function About() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} id="about" aria-labelledby="about-title">
      <div className={`${base.wrap} ${s.inner}`}>
        <div className={s.portrait}>
          {site.photo ? (
            <Image src={site.photo} alt="Dipika" fill sizes="(min-width: 800px) 40vw, 90vw" />
          ) : (
            <svg viewBox="0 0 400 480" aria-hidden="true" preserveAspectRatio="xMidYMax slice">
              {/* A shop open for business, shown until a photo is added */}
              <circle cx="200" cy="200" r="150" fill="var(--color-pale)" />
              <rect x="56" y="196" width="288" height="284" fill="var(--color-deep)" />
              <rect x="86" y="128" width="228" height="58" rx="12" fill="var(--color-deep)" />
              <text x="200" y="169" textAnchor="middle" fontSize="32" fontWeight="400" fill="var(--color-paper)">Dipika</text>
              <rect x="80" y="280" width="136" height="136" rx="8" fill="var(--color-paper)" />
              <path d="M148 372c-2-24 2-36 0-56M148 356c-30 2-38-14-38-28 20-2 36 8 38 28zM148 342c0-22 18-30 36-28 0 18-14 30-36 28z" fill="var(--color-mid)" stroke="var(--color-mid)" strokeWidth="4" strokeLinejoin="round" />
              <path d="M126 372h44l-7 44h-30z" fill="var(--color-sand)" />
              <rect x="240" y="274" width="80" height="206" rx="8" fill="var(--color-sand)" />
              <rect x="252" y="288" width="56" height="96" rx="6" fill="var(--color-paper)" />
              <path d="M280 296l-16 20h32z" fill="none" stroke="var(--color-deep)" strokeWidth="3" />
              <rect x="256" y="316" width="48" height="28" rx="5" fill="var(--color-deep)" />
              <text x="280" y="335" textAnchor="middle" fontSize="12" fontWeight="400" fill="var(--color-paper)">Open</text>
              <circle cx="254" cy="412" r="6" fill="var(--color-deep)" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <path
                  key={i}
                  d={`M${56 + i * 36} 196h36L${80 + i * 40} 252a20 20 0 0 1-40 0z`}
                  fill={i % 2 ? "var(--color-paper)" : "var(--color-mid)"}
                />
              ))}
              <rect x="48" y="188" width="304" height="12" rx="6" fill="var(--color-deep)" />
            </svg>
          )}
        </div>
        <div className={s.copy}>
          <p className={base.label}>About Me</p>
          <h2 id="about-title" className={base.title}>
            Hello, I&rsquo;m Dipika&nbsp;&ndash; Your Digital Growth Partner!
          </h2>
          <p className={s.lead}>
            I&rsquo;m a Digital Marketer dedicated to helping businesses establish, grow, and
            succeed in the digital world.
          </p>
          <p>
            With a creative mindset and a result-oriented approach, I work on strategies that
            connect brands with their target audience and turn online opportunities into business
            growth.
          </p>
          <p>
            Whether you&rsquo;re a startup, small business, entrepreneur, or established brand, I
            help you build a powerful digital identity through innovative marketing strategies and
            technology-driven solutions.
          </p>
        </div>
      </div>
      <div className={s.mission}>
        <div className={`${base.wrap} ${s.missionInner}`}>
          <div>
            <h3 className={s.missionLabel}>My Mission</h3>
            <p className={s.missionText} data-words>
              {mission.split(" ").map((word, i) => (
                <span key={i}>{word} </span>
              ))}
            </p>
          </div>
          <div className={s.missionMore}>
            <p>
              I believe digital marketing should be easy to understand, not only something for big
              brands. So I explain every step in simple words and plan around your goals.
            </p>
            <p>
              From your website to your social media and WhatsApp, I want to help people find your
              business, trust it, and stay connected with it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
