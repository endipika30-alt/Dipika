import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Mark } from "@/components/layout/Header";
import { isLoggedIn } from "@/lib/blog/session";
import { logout } from "./actions";
import s from "@/components/blog/Write.module.css";

export const metadata: Metadata = { title: "Write | Dipika", robots: { index: false, follow: false } };

export default async function WriteLayout({ children }: { children: React.ReactNode }) {
  await connection();
  return (
    <>
      <header className={s.top}>
        <Link href="/write"><Mark />My blog</Link>
        {(await isLoggedIn()) && <form action={logout}><button className={s.quiet}>Log out</button></form>}
      </header>
      <main className={s.main}>{children}</main>
    </>
  );
}
