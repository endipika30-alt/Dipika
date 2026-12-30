import type { ReactNode } from "react";
import base from "./Section.module.css";
import s from "./More.module.css";

/** A headline with a few short paragraphs beside it. */
export function More({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <div className={`${base.wrap} ${s.inner}`}>
        <h2 data-reveal>{title}</h2>
        <div className={s.text} data-reveal>{children}</div>
      </div>
    </section>
  );
}
