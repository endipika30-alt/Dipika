import { About } from "@/components/sections/about/About";
import { NextPage } from "@/components/sections/shared/NextPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about",
  "About Dipika | Digital Marketer in Delhi",
  "Meet Dipika, a digital marketer in Delhi with a creative mindset and a result-oriented approach. My mission: digital growth that is simple for every business.",
);

export default function Page() {
  return (
    <>
      <About />
      <NextPage href="/services">My Services</NextPage>
    </>
  );
}
