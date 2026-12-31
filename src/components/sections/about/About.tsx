"use client";

import Image from "next/image";
import { site } from "@/lib/site";
import { Icon } from "@/components/layout/Icon";
import { Ribbon } from "@/components/layout/Ribbon";
import { Numbers } from "../shared/Blocks";
import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import { ShopArt } from "./ShopArt";
import s from "./About.module.css";

const mission = "To make digital growth simple, effective, and accessible for every business.";

export function About() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} id="about" aria-labelledby="about-title">
      <div className={`${base.wrap} ${s.inner}`}>
        <div className={s.frame} data-pointer>
        <div className={s.portrait}>
          {site.photo ? (
            <Image className="no-save" draggable={false} src={site.photo} alt="Dipika, Digital Marketer in Delhi" fill sizes="(min-width: 800px) 40vw, 90vw" />
          ) : (
            <ShopArt />
          )}
        </div>
          <i><Icon name="search" /></i><i><Icon name="share" /></i><i><Icon name="chat" /></i>
        </div>
        <div className={s.copy}>
          <p className={base.label}>About Me</p>
          <h1 id="about-title" className={base.title}>
            Hello, I&rsquo;m Dipika&nbsp;&ndash; Your Digital Growth Partner!
          </h1>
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
      <Ribbon />
      <Numbers />
      <div className={s.mission} data-reveal data-pointer data-card="dark">
        <div className={`${base.wrap} ${s.missionInner}`}>
          <div>
            <h2 className={s.missionLabel}>My Mission</h2>
            <p className={s.missionText} data-words>
              {mission.split(" ").map((word, i) => (
                <span key={i}>{word} </span>
              ))}
            </p>
          </div>
          <div className={s.missionMore}>
            <p>
              I believe Digital Marketing should be easy to understand, not only something for big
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
