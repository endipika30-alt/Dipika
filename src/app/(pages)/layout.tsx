import { Shell } from "@/components/layout/Shell";

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <main>{children}</main>
    </Shell>
  );
}
