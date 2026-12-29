"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";
import s from "./Layout.module.css";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Why me", "/why-me"],
  ["Process", "/process"],
  ["Blog", "/blog"],
];

/** Small shop awning, echoing the banner drawing. */
export function Mark() {
  return (
    <svg viewBox="0 0 40 28" width="40" height="28" aria-hidden="true">
      <path d="M4 2h32l4 14H0z" fill="currentColor" />
      <path d="M12 2h8v14H10zM28 2h8l4 14H30z" fill="var(--color-sand)" />
      <path d="M0 16h10a5 5 0 0 1-10 0zM20 16h10a5 5 0 0 1-10 0z" fill="currentColor" />
      <path d="M10 16h10a5 5 0 0 1-10 0zM30 16h10a5 5 0 0 1-10 0z" fill="var(--color-sand)" />
    </svg>
  );
}

export function Header() {
  const path = usePathname();
  const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" : undefined);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={s.header} onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className={s.bar}>
        <Link className={s.brand} href="/" onClick={close}>
          <Mark />
          {site.name}
        </Link>
        <button
          type="button"
          className={s.toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-menu" className={`${s.nav} ${open ? s.open : ""}`} aria-label="Main">
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={current(href)} onClick={close}>{label}</Link>
          ))}
          <Link className={s.cta} href="/contact" aria-current={current("/contact")} onClick={close}>Let&rsquo;s Connect</Link>
        </nav>
      </div>
    </header>
  );
}
