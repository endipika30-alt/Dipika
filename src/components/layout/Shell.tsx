import Link from "next/link";
import type { ReactNode } from "react";
import { services } from "@/lib/services";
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
          <div className={s.about}>
            <Link className={s.brand} href="/"><Mark />{site.name}</Link>
            <p>Digital Marketing, websites, and WhatsApp solutions for growing businesses.</p>
            <div>
              <a href={`https://wa.me/${site.whatsapp}`} aria-label="WhatsApp"><Icon name="chat" /></a>
              <a href={`tel:+${site.whatsapp}`} aria-label="Call"><Icon name="phone" /></a>
              <a href={`mailto:${site.email}`} aria-label="Email"><Icon name="mail" /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <p>Pages</p>
            <ul>{links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Services">
            <p>Services</p>
            <ul>{services.map(({ slug, title }) => <li key={slug}><Link href={`/services/${slug}`}>{title}</Link></li>)}</ul>
          </nav>
          <address>
            <p>Contact</p>
            <ul>
              <li><a href={`tel:+${site.whatsapp}`}>{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>{site.name}, Digital Marketer in {site.location}</li>
            </ul>
          </address>
          <div className={s.wordmark} aria-hidden="true">Let&rsquo;s Grow</div>
        </footer>
      </div>
    </div>
  );
}
