import { Shell } from "@/components/layout/Shell";
import s from "@/components/blog/Blog.module.css";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <main className={s.page}>{children}</main>
    </Shell>
  );
}
