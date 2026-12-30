import { Motion } from "@/components/layout/Motion";
import { Shell } from "@/components/layout/Shell";
import s from "@/components/blog/Blog.module.css";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <Motion page className={s.page}>{children}</Motion>
    </Shell>
  );
}
