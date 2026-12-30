import type { Metadata } from "next";
import Link from "next/link";
import button from "@/components/layout/Button.module.css";
import { Go } from "@/components/layout/Go";
import { Shell } from "@/components/layout/Shell";
import s from "./not-found.module.css";

export const metadata: Metadata = { title: "Page Not Found | Dipika", description: "This page does not exist." };

export default function NotFound() {
  return (
    <Shell>
      <main className={s.page}>
        <h1>This Page Could Not Be Found</h1>
        <p>
          The link may be old or typed wrong. You can go back to the home page or see <Link href="/services">my services</Link>.
        </p>
        <Link className={button.dark} href="/">Go to Home<Go /></Link>
      </main>
    </Shell>
  );
}
