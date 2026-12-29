import { Process } from "@/components/sections/process/Process";
import { NextPage } from "@/components/sections/shared/NextPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/process",
  "My Work Process | Dipika, Digital Marketer in Delhi",
  "How I work in four steps: understand your business, plan the strategy, create and implement, then optimize and grow.",
);

export default function Page() {
  return (
    <>
      <Process />
      <NextPage href="/contact">Let’s Connect</NextPage>
    </>
  );
}
