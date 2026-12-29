import base from "../shared/Section.module.css";
import { Moving } from "../shared/Moving";
import { SalesGraphArt } from "../shared/SectionArt";
import art from "../shared/SectionArt.module.css";
import s from "./CallToAction.module.css";

export function CallToAction() {
  return (
    <section className={s.cta} aria-labelledby="cta-title">
      <div className={`${base.wrap} ${art.row}`}>
        <div>
          <h2 id="cta-title" className={s.title}>Ready to Grow Your Business Online?</h2>
          <p className={s.text}>
            Let&rsquo;s turn your business ideas into a powerful digital presence. Get in touch
            today and let&rsquo;s create something amazing together!
          </p>
          <a className={base.button} href="#contact">Let&rsquo;s Connect</a>
        </div>
        <Moving><SalesGraphArt /></Moving>
      </div>
    </section>
  );
}
