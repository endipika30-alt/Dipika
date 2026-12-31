import Image from "next/image";
import Link from "next/link";
import { useId, type ReactNode } from "react";
import b from "@/components/layout/Button.module.css";
import { Go } from "@/components/layout/Go";
import { Icon, type IconName } from "@/components/layout/Icon";
import { clients } from "@/lib/clients";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import base from "./Section.module.css";
import s from "./Blocks.module.css";

/** Ready-made sections. Every page builds itself from these, with its own words. */

export type Item = [icon: IconName, name: string, text: string];
type Head = { label?: string; title: string; lead?: string };

function Heading({ id, label, title, lead }: Head & { id: string }) {
  return (
    <div className={s.head} data-reveal>
      {label && <p className={s.label}>{label}</p>}
      <h2 id={id}>{title}</h2>
      {lead && <p className={s.lead}>{lead}</p>}
    </div>
  );
}

type Chip = [IconName, string];

/** A 3D picture on a green box, with two small labels floating over it. */
export function Stage({ art, chips = [] }: { art: "phone" | "laptop" | "clipboard" | "shop" | "lens" | "mail"; chips?: Chip[] }) {
  return (
    <div className={s.stage} data-reveal data-pointer>
      <Image src={`/home/${art}.webp`} alt="" width={800} height={800} sizes="(min-width: 900px) 440px, 80vw" />
      {chips.map(([icon, text]) => <span key={text}><i><Icon name={icon} /></i>{text}</span>)}
    </div>
  );
}

/** A big 3D picture on one side; a headline, text and ticked points on the other. "flip" puts the picture on the right. */
export function Feature({ label, title, lead, art, chips, points, flip, children }: Head & {
  art: Parameters<typeof Stage>[0]["art"];
  chips?: Chip[];
  points: string[];
  flip?: boolean;
  children?: ReactNode;
}) {
  const id = useId();
  return (
    <section className={`${base.wrap} ${s.feature} ${flip ? s.flip : ""}`} aria-labelledby={id}>
      <Stage art={art} chips={chips} />
      <div>
        <Heading id={id} label={label} title={title} lead={lead} />
        <ul className={s.points}>
          {points.map((point) => <li key={point} data-reveal><i><Icon name="check" /></i>{point}</li>)}
        </ul>
        {children && <div className={s.actions} data-reveal>{children}</div>}
      </div>
    </section>
  );
}

/** Cards with an icon. The first one is dark, so the row has a clear start. */
export function Cards({ items, ...head }: Head & { items: Item[] }) {
  const id = useId();
  return (
    <section className={base.wrap} aria-labelledby={id}>
      <Heading id={id} {...head} />
      <ul className={s.cards} data-count={items.length}>
        {items.map(([icon, name, text], i) => (
          <li key={name} data-reveal data-pointer data-card={i === 0 ? "dark" : ""}>
            <i><Icon name={icon} /></i>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Steps joined by a line, on a pale green box. */
export function Path({ items, ...head }: Head & { items: Item[] }) {
  const id = useId();
  return (
    <section className={s.path} aria-labelledby={id}>
      <Heading id={id} {...head} />
      <ol data-count={items.length}>
        {items.map(([icon, name, text], i) => (
          <li key={name} data-reveal>
            <i><Icon name={icon} /><b>{i + 1}</b></i>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** True numbers only. The clients and services are counted from their lists. */
export function Numbers() {
  const facts = [
    [site.years, "Years of Experience", "That I bring to every project"],
    [services.length, "Services", "Marketing, websites, and WhatsApp in one place"],
    [clients.length, "Client Businesses", "From travel and healthcare to car care"],
  ] as const;
  return (
    <dl className={s.numbers}>
      {facts.map(([number, name, text]) => (
        <div key={name} data-reveal>
          <dt>{name}</dt>
          <dd><b>{number}</b><span>{text}</span></dd>
        </div>
      ))}
    </dl>
  );
}

/** The clients' names, with a link to My Work. */
export function ClientNames() {
  const id = useId();
  return (
    <section className={s.clients} data-reveal aria-labelledby={id}>
      <div>
        <h2 id={id}>Businesses I Have Worked With</h2>
        <Link className={b.more} href="/work">See My Work<Go /></Link>
      </div>
      <ul>{clients.map(({ name, icon }) => <li key={name}><Icon name={icon} />{name}</li>)}</ul>
    </section>
  );
}

/** Questions that open when pressed. */
export function Questions({ items, ...head }: Head & { items: [question: string, answer: string][] }) {
  const id = useId();
  return (
    <section className={`${base.wrap} ${s.questions}`} aria-labelledby={id}>
      <Heading id={id} {...head} />
      <div>
        {items.map(([question, answer], i) => (
          <details key={question} name={id} open={i === 0} data-reveal>
            <summary><h3>{question}</h3><i aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** The bright box that asks the visitor to get in touch, with a picture for the page. "about" goes into the WhatsApp message. */
export function Invite({ title, text, about, art = "bulb" }: {
  title: string;
  text: string;
  about?: string;
  art?: "bulb" | "mail" | "chat" | "megaphone" | "target" | "lens";
}) {
  const id = useId();
  const chat = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(about ?? "Hi Dipika, I visited your website and want to talk about my business.")}`;
  return (
    <section className={s.invite} data-reveal data-pointer data-card="dark" aria-labelledby={id}>
      <div>
        <h2 id={id}>{title}</h2>
        <p>{text}</p>
        <div className={s.actions}>
          <a className={b.dark} href={chat}>Chat on WhatsApp<Go /></a>
          <Link className={s.ghost} href="/contact">Contact Details</Link>
        </div>
      </div>
      <Image src={`/home/${art}.webp`} alt="" width={760} height={760} sizes="300px" />
    </section>
  );
}
