"use client";

import Link from "next/link";
import { ShopArt } from "../about/ShopArt";
import { Plant } from "../process/Process";
import { MegaphoneArt } from "../services/ServiceArt";
import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import { TargetArt } from "../why/WhyMe";
import s from "./Explore.module.css";

const pages = [
  { href: "/about", title: "About Me", text: "Your Digital Growth Partner!", art: <ShopArt /> },
  { href: "/services", title: "My Services", text: "Complete Digital Solutions for Your Business", art: <MegaphoneArt /> },
  { href: "/why-me", title: "Why Choose Me?", text: "A strategy that delivers value.", art: <TargetArt /> },
  { href: "/process", title: "My Work Process", text: "Turning Your Ideas Into Digital Success", art: <Plant step={3} /> },
];

/** Home's way into the other pages: one drawing, a name and one line each. */
export function Explore() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} aria-label="More about Dipika">
      <ul className={`${base.wrap} ${s.list}`} data-stagger>
        {pages.map(({ href, title, text, art }) => (
          <li key={href}>
            <Link href={href}>
              <span className={s.art}>{art}</span>
              <h2>{title}</h2>
              <p>{text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
