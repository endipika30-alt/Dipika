import { site } from "@/lib/site";
import { Mark } from "./Header";
import s from "./Layout.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.footInner}>
        <div>
          <a className={s.brand} href="/#top"><Mark />{site.name}</a>
          <p>Your Growth Partner in the Digital World.</p>
        </div>
        <p className={s.sign}>Connect. Collaborate. Grow.</p>
      </div>
    </footer>
  );
}
