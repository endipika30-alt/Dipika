import Link from "next/link";
import { Cards, ClientNames, Feature, Invite } from "@/components/sections/shared/Blocks";
import { More } from "@/components/sections/shared/More";
import { About } from "@/components/sections/about/About";
import { NextPage } from "@/components/sections/shared/NextPage";
import { StructuredData, pageData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about",
  "About Dipika | Digital Marketer in Delhi",
  "Meet Dipika, a Digital Marketer in Delhi with a creative mindset and a result-oriented approach. My mission: digital growth that is simple for every business.",
);

export default function Page() {
  return (
    <>
      <StructuredData data={pageData("/about", "About", "person")} />
      <About />
      <Cards
        label="My Values"
        title="What Guides My Work"
        lead="Tools and trends change every month. These four things stay the same in every project."
        items={[
          ["target", "Your Goal Comes First", "I start with what you want, such as calls, orders, or visits, and then choose the marketing."],
          ["talk", "Simple Words", "I explain the plan without heavy technical terms, so you always know what is being done."],
          ["pen", "Fresh Ideas", "Your brand has its own story. I look for ideas that fit it, not a copy of what others post."],
          ["check", "Honest Advice", "If a service is not useful for you right now, I will tell you and suggest a better first step."],
        ]}
      />
      <Feature
        label="How I Help"
        title="From Being Unknown to Being Remembered"
        lead="A customer rarely buys the first time they see you. I look at the full journey and work on each part of it."
        art="phone"
        chips={[["share", "Social Media"], ["chat", "WhatsApp"]]}
        points={[
          "Get found on Google when people search for what you sell.",
          "Get noticed on Facebook and Instagram with useful, good-looking posts.",
          "Build trust with a clear website that explains your offer.",
          "Stay in touch through quick and polite replies on WhatsApp.",
        ]}
      />
      <More title="My Approach to Digital Marketing">
        <p>
          My work starts with a simple question: how do your customers look for you? Some search on Google, some scroll through Facebook and Instagram, and some want to ask a question on WhatsApp first. The answer tells me where your business should be seen.
        </p>
        <p>
          My <Link href="/services">Website and Digital Marketing Services</Link> go together, because the two depend on each other. An ad brings a visitor to your website, and the website has to explain your offer clearly. In my <Link href="/process">four-step work process</Link>, I plan both together, so your message stays the same everywhere.
        </p>
        <p>
          I am based in Shalimar Bagh, Delhi, and I work with businesses directly. You talk to me about the idea, the design, and the changes. I also write about trending topics, news, and marketing on my <Link href="/blog">Daily Blog</Link>, so you can see how I think before we speak.
        </p>
      </More>
      <ClientNames />
      <Invite art="mail" title="Let’s Get to Know Your Business" text="Tell me what you do and what you want to improve. I will listen first, and then suggest where to begin." />
      <NextPage href="/services">My Services</NextPage>
    </>
  );
}
