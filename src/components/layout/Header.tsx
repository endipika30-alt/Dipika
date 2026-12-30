"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";
import b from "./Button.module.css";
import { Go } from "./Go";
import { links } from "./links";
import { Mark } from "./Mark";
import s from "./Shell.module.css";

export function Header() {
  const path = usePathname();
  const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" : undefined);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={s.header} onKeyDown={(e) => e.key === "Escape" && close()}>
      <Link className={s.brand} href="/" onClick={close}><Mark />{site.name}</Link>
      <button type="button" className={s.toggle} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-menu" className={s.nav} data-open={open} aria-label="Main">
        {links.map(([label, href]) => (
          <Link key={href} href={href} aria-current={current(href)} onClick={close}>{label}</Link>
        ))}
        <Link className={`${b.dark} ${s.cta}`} href="/contact" onClick={close}>Let&rsquo;s Connect<Go /></Link>
      </nav>
    </header>
  );
}
