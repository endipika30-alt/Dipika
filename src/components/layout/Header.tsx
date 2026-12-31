"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import b from "./Button.module.css";
import { Go } from "./Go";
import { Icon } from "./Icon";
import { links } from "./links";
import { Mark } from "./Mark";
import s from "./Shell.module.css";

export function Header() {
  const path = usePathname();
  const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" : undefined);
  const [open, setOpen] = useState(false);
  /** The list of services. It opens by a press only, not when the mouse passes over it. */
  const [listOpen, setListOpen] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const listButton = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    setListOpen(false);
  };

  useEffect(() => {
    if (!listOpen) return;
    const outside = (e: PointerEvent) => !list.current?.contains(e.target as Node) && setListOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [listOpen]);

  const escape = () => {
    if (!listOpen) return setOpen(false);
    setListOpen(false);
    listButton.current?.focus();
  };

  return (
    <header className={s.header} onKeyDown={(e) => e.key === "Escape" && escape()}>
      <Link className={s.brand} href="/" onClick={close}><Mark />{site.name}</Link>
      <button type="button" className={s.toggle} aria-expanded={open} aria-controls="site-menu" onClick={() => (open ? close() : setOpen(true))}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-menu" className={s.nav} data-open={open} aria-label="Main">
        {links.map(([label, href]) =>
          href === "/services" ? (
            <div key={href} ref={list} className={s.group}>
              <button ref={listButton} type="button" data-current={current(href)} aria-expanded={listOpen} aria-controls="services-menu" onClick={() => setListOpen(!listOpen)}>
                {label}<Icon name="go" />
              </button>
              <ul id="services-menu" className={s.list} data-open={listOpen}>
                {services.map(({ slug, title, art }) => (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} aria-current={current(`/services/${slug}`)} onClick={close}>
                      <Image src={`/home/${art}.webp`} alt="" width={480} height={480} sizes="48px" />{title}
                    </Link>
                  </li>
                ))}
                <li><Link className={s.all} href={href} aria-current={path === href ? "page" : undefined} onClick={close}>All Services<Icon name="go" /></Link></li>
              </ul>
            </div>
          ) : (
            <Link key={href} href={href} aria-current={current(href)} onClick={close}>{label}</Link>
          ),
        )}
        <Link className={`${b.dark} ${s.cta}`} href="/contact" onClick={close}>Let&rsquo;s Connect<Go /></Link>
      </nav>
    </header>
  );
}
