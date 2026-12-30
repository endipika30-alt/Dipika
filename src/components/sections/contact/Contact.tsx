import b from "@/components/layout/Button.module.css";
import { Go } from "@/components/layout/Go";
import Image from "next/image";
import { site } from "@/lib/site";
import base from "../shared/Section.module.css";
import s from "./Contact.module.css";

/** Details come from src/lib/site.ts. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className={`${base.wrap} ${s.inner}`}>
        <div>
          <h1 id="contact-title" className={base.title}>Let&rsquo;s Talk About Your Business!</h1>
          <p className={base.lead}>
            Have a project in mind? Looking for someone to manage your Digital Marketing, build
            your website, or automate your WhatsApp communication?
          </p>
          <p className={s.love}>I&rsquo;d love to hear from you!</p>
          <Image className={s.art} src="/home/chat.webp" alt="" width={480} height={480} sizes="260px" />
        </div>
        <div className={s.card} data-pointer data-card="dark">
          <p className={s.name}>{site.name}</p>
          <p>{site.role}</p>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <mark>Your email goes here</mark>}
              </dd>
            </div>
            <div>
              <dt>Phone / WhatsApp</dt>
              <dd>
                {site.whatsapp ? (
                  <a href={`https://wa.me/${site.whatsapp}`}>{site.phone}</a>
                ) : (
                  <mark>Your number goes here</mark>
                )}
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{site.location}</dd>
            </div>
          </dl>
          {site.whatsapp && <a className={`${b.bright} ${s.chat}`} href={`https://wa.me/${site.whatsapp}`}>Chat on WhatsApp<Go /></a>}
        </div>
      </div>
    </section>
  );
}
