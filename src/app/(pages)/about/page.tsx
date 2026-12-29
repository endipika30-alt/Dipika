import Link from "next/link";
import { More } from "@/components/sections/shared/More";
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
      <More title="What I do as a digital marketer">
        <p>
          My work starts with a simple question: how do your customers look for you? Some search on Google, some scroll through Facebook and Instagram, and some want to ask a question on WhatsApp first. The answer tells me where your business should be seen.
        </p>
        <p>
          My <Link href="/services">website and digital marketing services</Link> go together, because the two depend on each other. An ad brings a visitor to your website, and the website has to explain your offer clearly. My <Link href="/process">four-step work process</Link> plans both together, so your message stays the same everywhere.
        </p>
        <p>
          I am based in Shalimar Bagh, Delhi, and I work with businesses directly. You talk to me about the idea, the design, and the changes. I also share marketing tips and notes from my daily work on my <Link href="/blog">digital marketing blog</Link>, so you can see how I think before we speak.
        </p>
      </More>
      <NextPage href="/services">My Services</NextPage>
    </>
  );
}
