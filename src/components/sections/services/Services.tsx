"use client";

import Image from "next/image";
import { Ribbon } from "@/components/layout/Ribbon";
import { useSectionMotion } from "../shared/useSectionMotion";
import base from "../shared/Section.module.css";
import s from "./Services.module.css";

const services = [
  {
    title: "Digital Marketing",
    art: "target",
    text: "Grow your brand visibility, reach your ideal audience, generate quality leads, and increase conversions with strategic Digital Marketing.",
    tags: ["SEO", "Social Media Marketing", "Google Ads", "Facebook & Instagram Ads"],
  },
  {
    title: "Website Development",
    art: "browser",
    text: "Get a professional, responsive, and user-friendly website designed to represent your business and convert visitors into customers.",
    tags: ["Business Websites", "E-Commerce", "WordPress", "Custom Websites"],
  },
  {
    title: "Website Designing",
    art: "design",
    text: "Beautiful designs meet functionality. Create a stunning online identity with attractive layouts and seamless user experiences.",
    tags: ["UI/UX Design", "Landing Pages", "Responsive Design", "Website Redesign"],
  },
  {
    title: "WhatsApp API Solutions",
    art: "chat",
    text: "Automate customer communication, streamline business conversations, and improve customer engagement using WhatsApp Business API solutions.",
    tags: ["WhatsApp Automation", "Chatbots", "Bulk Messaging", "Automated Notifications"],
  },
];

export function Services() {
  const root = useSectionMotion<HTMLElement>();

  return (
    <section ref={root} id="services" aria-labelledby="services-title">
      <div className={`${base.wrap} ${s.head}`}>
        <div>
          <p className={base.label}>My Services</p>
          <h1 id="services-title" className={base.title}>
            Complete Digital Solutions for Your Business
          </h1>
        </div>
        <p className={s.lead}>
          From building your website to promoting your brand online, I offer everything you need to
          grow your business digitally.
        </p>
      </div>
      <Ribbon />
      <div className={s.details}>
        <div className={`${base.wrap} ${s.inner}`}>
          <div className={s.grid}>
            {services.map(({ title, text, tags, art }) => (
              <article key={title} id={title.toLowerCase().replaceAll(" ", "-")} data-reveal data-pointer data-card>
                <Image src={`/home/${art}.webp`} alt={title} width={480} height={480} sizes="220px" />
                <h2>{title}</h2>
                <p>{text}</p>
                <ul>
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className={s.closing}>Let&rsquo;s Grow Your Business Digitally!</p>
        </div>
      </div>
    </section>
  );
}
