import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import s from "@/components/blog/Blog.module.css";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className={s.page}>{children}</main>
      <Footer />
    </>
  );
}
