"use client";

import { useSectionMotion } from "../shared/useSectionMotion";
import { BarGraph } from "../shared/GrowthGraphs";
import base from "../shared/Section.module.css";
import s from "./Services.module.css";

const services = [
  {
    title: "Digital Marketing",
    text: "Grow your brand visibility, reach your ideal audience, generate quality leads, and increase conversions with strategic digital marketing.",
    tags: ["SEO", "Social Media Marketing", "Google Ads", "Facebook & Instagram Ads"],
  },
  {
    title: "Website Development",
    text: "Get a professional, responsive, and user-friendly website designed to represent your business and convert visitors into customers.",
    tags: ["Business Websites", "E-commerce", "WordPress", "Custom Websites"],
  },
  {
    title: "Website Designing",
    text: "Beautiful designs meet functionality. Create a stunning online identity with attractive layouts and seamless user experiences.",
    tags: ["UI/UX Design", "Landing Pages", "Responsive Design", "Website Redesign"],
  },
  {
    title: "WhatsApp API Solutions",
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
          <p className={base.label}>OUR SERVICES</p>
          <h2 id="services-title" className={base.title}>
            Complete Digital Solutions for Your Business
          </h2>
        </div>
        <p className={s.lead}>
          From building your website to promoting your brand online, I offer everything you need to
          grow your business digitally.
        </p>
      </div>
      <div className={s.details}>
        <div className={`${base.wrap} ${s.inner}`}>
          <BarGraph />
          <div className={s.grid} data-stagger>
            {services.map(({ title, text, tags }) => (
              <article key={title}>
                <h3>{title}</h3>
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
