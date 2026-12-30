"use client";

import Link from "next/link";
import { useState } from "react";
import { Mark } from "@/components/layout/Header";
import { site } from "@/lib/site";
import { Icon } from "./Icon";
import { links } from "./links";
import s from "./Home.module.css";

export function HomeHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className={s.header} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <Link className={s.brand} href="/"><Mark />{site.name}</Link>
      <button type="button" className={s.toggle} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-menu" className={s.nav} data-open={open} aria-label="Main">
        {links.map(([label, href]) => (
          <Link key={href} href={href} aria-current={href === "/" ? "page" : undefined}>{label}</Link>
        ))}
        <Link className={s.dark} href="/contact">Let&rsquo;s Connect<i><Icon name="go" /></i></Link>
      </nav>
    </header>
  );
}
