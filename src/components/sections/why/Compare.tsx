import { Icon } from "@/components/layout/Icon";
import base from "../shared/Section.module.css";
import s from "./Compare.module.css";

const rows = [
  ["Explain your business again to each person", "Explain it once, and I use it everywhere"],
  ["The website, ads, and posts can look unrelated", "One look and one message in every place"],
  ["You have to find out who handles which problem", "One person to call for all of it"],
  ["Each part is planned on its own", "Marketing, website, and WhatsApp planned together"],
];

/** Two ways to get the work done, side by side. */
export function Compare() {
  return (
    <section className={base.wrap} aria-labelledby="compare-title">
      <h2 id="compare-title" className={s.title} data-reveal>One Person for Everything, or Many?</h2>
      <p className={s.lead} data-reveal>Marketing, design, and WhatsApp are often done by different people. This is what changes when you work with me.</p>
      <div className={s.compare}>
        <div data-reveal>
          <h3>Different People for Each Part</h3>
          <ul>{rows.map(([many]) => <li key={many}><i aria-hidden="true" />{many}</li>)}</ul>
        </div>
        <div data-reveal data-pointer data-card="dark">
          <h3>Working With Me</h3>
          <ul>{rows.map(([, one]) => <li key={one}><i><Icon name="check" /></i>{one}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
