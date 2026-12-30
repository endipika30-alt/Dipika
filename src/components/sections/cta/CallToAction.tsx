import Link from "next/link";
import base from "../shared/Section.module.css";
import s from "./CallToAction.module.css";

export function CallToAction() {
  return (
    <section className={s.cta} aria-labelledby="cta-title">
      <div className={`${base.wrap} ${s.inner}`}>
        <h2 id="cta-title" className={s.title}>Ready To Grow Your Business Online?</h2>
        <div>
          <p>
            Let&rsquo;s turn your business ideas into a powerful digital presence. Get in touch
            today and let&rsquo;s create something amazing together!
          </p>
          <Link className={base.button} href="/contact">Let&rsquo;s Connect</Link>
        </div>
      </div>
    </section>
  );
}
