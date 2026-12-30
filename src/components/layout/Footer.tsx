import Link from "next/link";
import { site } from "@/lib/site";
import { Mark } from "./Header";
import s from "./Layout.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.footInner}>
        <div>
          <Link className={s.brand} href="/"><Mark />{site.name}</Link>
          <p>Your Growth Partner In The Digital World.</p>
        </div>
        <p className={s.sign}>Connect. Collaborate. Grow.</p>
      </div>
    </footer>
  );
}
