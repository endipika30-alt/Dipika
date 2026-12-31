import { Icon, type IconName } from "@/components/layout/Icon";
import base from "../shared/Section.module.css";
import s from "./Exchange.module.css";

const steps: [icon: IconName, name: string, give: string, get: string][] = [
  ["talk", "Understand", "Your business details, your customers, and your goal", "A clear picture of what needs attention first"],
  ["pen", "Plan", "Your budget, your logo, and your photos", "A simple plan with channels, topics, and pages"],
  ["rocket", "Create", "Your feedback and your approval", "Finished posts, ads, pages, or WhatsApp replies"],
  ["target", "Improve", "News about offers, prices, and new products", "Suggestions based on how people respond"],
];

/** For each step: what the client gives and what the client gets. */
export function Exchange() {
  return (
    <section className={base.wrap} aria-labelledby="exchange-title">
      <h2 id="exchange-title" className={s.title} data-reveal>What I Need from You, and What You Get</h2>
      <p className={s.lead} data-reveal>You know your business, and I know marketing. Each step works best when we both do a small part.</p>
      <ol className={s.list}>
        {steps.map(([icon, name, give, get], i) => (
          <li key={name} data-reveal data-pointer data-card="flat">
            <h3><i><Icon name={icon} /></i><span><small>Step {i + 1}</small>{name}</span></h3>
            <p><b>You Share</b>{give}</p>
            <p><b>You Get</b>{get}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
