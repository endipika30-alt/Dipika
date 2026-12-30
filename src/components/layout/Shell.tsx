import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Header } from "./Header";
import { Icon } from "./Icon";
import { links } from "./links";
import { Mark } from "./Mark";
import s from "./Shell.module.css";

/** The menu, the white sheet and the footer around every page. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={s.stage}>
      <div className={s.sheet}>
        <Header />
        {children}
        <footer className={s.footer}>
          <Link className={s.brand} href="/"><Mark />{site.name}</Link>
          <nav aria-label="Footer">
            {links.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <div>
            <a href={`https://wa.me/${site.whatsapp}`} aria-label="WhatsApp"><Icon name="chat" /></a>
            <a href={`tel:+${site.whatsapp}`} aria-label="Call"><Icon name="phone" /></a>
            <a href={`mailto:${site.email}`} aria-label="Email"><Icon name="mail" /></a>
          </div>
          <p>{site.name}, Digital Marketer in {site.location}</p>
        </footer>
      </div>
    </div>
  );
}
