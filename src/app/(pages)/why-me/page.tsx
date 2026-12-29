import { WhyMe } from "@/components/sections/why/WhyMe";
import { NextPage } from "@/components/sections/shared/NextPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/why-me",
  "Why Work With Dipika? | Digital Marketer in Delhi",
  "Customized strategies, a creative approach, transparent communication and dedicated support, with a focus on leads, engagement and business growth.",
);

export default function Page() {
  return (
    <>
      <WhyMe />
      <NextPage href="/process">My Work Process</NextPage>
    </>
  );
}
