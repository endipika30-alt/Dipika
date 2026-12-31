import Image from "next/image";
import Link from "next/link";
import { Opening } from "@/components/layout/Art";
import b from "@/components/layout/Button.module.css";
import { Go } from "@/components/layout/Go";
import { Icon, type IconName } from "@/components/layout/Icon";
import { services, type Service } from "@/lib/services";
import { site } from "@/lib/site";
import { Feature, Invite, Path } from "../shared/Blocks";
import { More } from "../shared/More";
import base from "../shared/Section.module.css";
import { content } from "./content";
import s from "./ServicePage.module.css";

/** An icon for each card. A card with a new name gets a tick. */
const icons: Record<string, IconName> = {
  "SEO": "search",
  "Social Media Marketing": "share",
  "Google Ads": "click",
  "Facebook & Instagram Ads": "heart",
  "Business Websites": "building",
  "E-Commerce": "cart",
  "WordPress": "globe",
  "Custom Websites": "tools",
  "UI/UX Design": "pen",
  "Landing Pages": "flag",
  "Responsive Design": "phone",
  "Website Redesign": "star",
  "WhatsApp Automation": "rocket",
  "Chatbots": "talk",
  "Bulk Messaging": "people",
  "Automated Notifications": "clock",
};

/** Shorter names for the labels around the top picture. */
const short: Record<string, string> = {
  "Social Media Marketing": "Social Media",
  "Facebook & Instagram Ads": "Instagram Ads",
  "WhatsApp Automation": "Automation",
  "Automated Notifications": "Notifications",
};

/** One service on its own page. The words are in content.tsx. */
export function ServicePage({ service }: { service: Service }) {
  const { headline, lead, included, fit, steps, about, questions } = content[service.slug];
  const chat = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi Dipika, I want to know more about ${service.title}.`)}`;

  return (
    <>
      <section className={`${base.wrap} ${s.hero}`} aria-labelledby="service-title">
        <Opening art={service.art} chips={included.items.map(([name]) => [icons[name] ?? "check", short[name] ?? name])}>
          <Link className={base.label} href="/services">My Services</Link>
          <h1 id="service-title" className={base.title}>{headline}</h1>
          <p className={base.lead}>{lead}</p>
          <div className={s.actions}>
            <Link className={b.dark} href="/contact">Get Started<Go /></Link>
            <a className={b.light} href={chat}>Chat on WhatsApp<Go /></a>
          </div>
        </Opening>
      </section>

      <section className={`${base.wrap} ${s.included}`} aria-labelledby="included-title">
        <h2 id="included-title" data-reveal>{included.title}</h2>
        <ul>
          {included.items.map(([name, text]) => (
            <li key={name} data-reveal data-pointer data-card>
              <h3><i><Icon name={icons[name] ?? "check"} /></i>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Feature label="Is It for You?" {...fit} />
      <Path label="Step by Step" {...steps} />
      <More title={about.title}>{about.text}</More>

      <section className={`${base.wrap} ${s.questions}`} aria-labelledby="questions-title">
        <div data-reveal data-pointer data-card="dark">
          <h2 id="questions-title">Common Questions</h2>
          <dl>
            {questions.map(([question, answer]) => (
              <div key={question}>
                <dt>{question}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <nav className={`${base.wrap} ${s.others}`} aria-labelledby="others-title">
        <h2 id="others-title" data-reveal>Explore My Other Services</h2>
        <ul>
          {services.filter(({ slug }) => slug !== service.slug).map(({ slug, title, art }) => (
            <li key={slug} data-reveal data-pointer data-card>
              <Image src={`/home/${art}.webp`} alt="" width={480} height={480} sizes="80px" />
              <Link className={b.more} href={`/services/${slug}`}>{title}<Go /></Link>
            </li>
          ))}
        </ul>
      </nav>
      <Invite
        title={`Let’s Talk About ${service.title}`}
        text="Tell me what you have now and what you want to change. I will suggest a simple first step."
        about={`Hi Dipika, I want to know more about ${service.title}.`}
      />
    </>
  );
}
