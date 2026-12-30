import Link from "next/link";
import { Go } from "@/components/layout/Go";
import s from "./NextPage.module.css";

/** The last line of a page: where to go next. */
export function NextPage({ href, children }: { href: string; children: string }) {
  return (
    <nav className={s.next} data-reveal data-pointer aria-label="Next page">
      <Link href={href}><span><small>Next</small>{children}</span><Go /></Link>
    </nav>
  );
}
