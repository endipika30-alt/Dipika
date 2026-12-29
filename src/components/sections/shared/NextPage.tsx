import Link from "next/link";
import base from "./Section.module.css";
import s from "./NextPage.module.css";

/** The last line of a page: where to go next. */
export function NextPage({ href, children }: { href: string; children: string }) {
  return (
    <nav className={`${base.wrap} ${s.next}`} aria-label="Next page">
      <Link href={href}><span>Next</span>{children}</Link>
    </nav>
  );
}
