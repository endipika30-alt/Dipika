"use client";

import Image from "next/image";
import Link from "next/link";
import { Opening } from "@/components/layout/Art";
import b from "@/components/layout/Button.module.css";
import { Go } from "@/components/layout/Go";
import { Ribbon } from "@/components/layout/Ribbon";
import { services, type Service } from "@/lib/services";
import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import s from "./Services.module.css";

const summaries: Record<Service["slug"], string> = {
  "digital-marketing":
    "Grow your brand visibility, reach your ideal audience, generate quality leads, and increase conversions with strategic Digital Marketing.",
  "website-development":
    "Get a professional, responsive, and user-friendly website designed to represent your business and convert visitors into customers.",
  "website-designing":
    "Beautiful designs meet functionality. Create a stunning online identity with attractive layouts and seamless user experiences.",
  "whatsapp-api-solutions":
    "Automate customer communication, streamline business conversations, and improve customer engagement using WhatsApp Business API solutions.",
};

export function Services() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} id="services" aria-labelledby="services-title">
      <div className={`${base.wrap} ${s.head}`}>
        <Opening
          art="laptop"
          chips={[["search", "SEO"], ["click", "Google Ads"], ["share", "Social Media"], ["chat", "WhatsApp"], ["globe", "Websites"]]}
        >
          <p className={base.label}>My Services</p>
          <h1 id="services-title" className={base.title}>
            Complete Digital Solutions for Your Business
          </h1>
          <p className={base.lead}>
            From building your website to promoting your brand online, I offer everything you need to
            grow your business digitally.
          </p>
        </Opening>
      </div>
      <Ribbon />
      <div className={s.details}>
        <div className={`${base.wrap} ${s.inner}`}>
          <div className={s.grid}>
            {services.map(({ slug, title, tags, art }) => (
              <article key={slug} data-reveal data-pointer data-card>
                <Image src={`/home/${art}.webp`} alt={title} width={480} height={480} sizes="220px" />
                <h2>{title}</h2>
                <p>{summaries[slug]}</p>
                <ul>
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <Link className={`${b.more} ${s.more}`} href={`/services/${slug}`}><span>Learn More<span className="sr-only"> About {title}</span></span><Go /></Link>
              </article>
            ))}
          </div>
          <p className={s.closing}>Let&rsquo;s Grow Your Business Digitally!</p>
        </div>
      </div>
    </section>
  );
}
