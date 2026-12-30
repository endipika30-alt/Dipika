"use client";

import Link from "next/link";
import { ShopArt } from "../about/ShopArt";
import { Plant } from "../process/Process";
import { MegaphoneArt } from "../services/ServiceArt";
import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import { TargetArt } from "../why/WhyMe";
import { BlogArt, LetterArt } from "./PageArt";
import s from "./Explore.module.css";

const pages = [
  {
    href: "/about",
    title: "About Me",
    text: "I’m a Digital Marketer in Shalimar Bagh, Delhi. I help startups, small businesses, and brands get seen online. My mission is to make digital growth simple for every business.",
    link: "Learn More About Me",
    art: <ShopArt />,
  },
  {
    href: "/services",
    title: "My Services",
    text: "I offer Digital Marketing, Website Development, Website Designing, and WhatsApp API Solutions. See what each service includes and find the right one to start with.",
    link: "View My Services",
    art: <MegaphoneArt />,
  },
  {
    href: "/why-me",
    title: "Why Choose Me?",
    text: "Every business is different, so I plan the work around your goals. I explain everything in simple words, and you always talk directly to me.",
    link: "Why Work With Me",
    art: <TargetArt />,
  },
  {
    href: "/process",
    title: "My Work Process",
    text: "I work in four steps. I understand your business, plan the strategy, create the work, and then keep improving it. See what happens at each step.",
    link: "View My Work Process",
    art: <Plant step={3} />,
  },
  {
    href: "/blog",
    title: "Daily Blog",
    text: "Read daily updates on news, social media, technology, and online business. Every post is short and written in simple words.",
    link: "Read My Daily Blog",
    art: <BlogArt />,
  },
  {
    href: "/contact",
    title: "Let’s Connect",
    text: "Tell me about your business on WhatsApp, phone, or email. This page also explains what to include in your first message.",
    link: "Contact Me",
    art: <LetterArt />,
  },
];

/** A short summary of every other page, each with its drawing and a link. */
export function Explore() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} aria-label="All pages">
      <ul className={`${base.wrap} ${s.list}`} data-stagger>
        {pages.map(({ href, title, text, link, art }) => (
          <li key={href}>
            <div className={s.art}>{art}</div>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
              <Link href={href}>{link}</Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
