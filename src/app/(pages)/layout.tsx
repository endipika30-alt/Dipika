import { Motion } from "@/components/layout/Motion";
import { Shell } from "@/components/layout/Shell";

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <Motion page>{children}</Motion>
    </Shell>
  );
}
