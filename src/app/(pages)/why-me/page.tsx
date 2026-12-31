import Link from "next/link";
import { ClientNames, Feature, Invite, Numbers } from "@/components/sections/shared/Blocks";
import { More } from "@/components/sections/shared/More";
import { Compare } from "@/components/sections/why/Compare";
import { WhyMe } from "@/components/sections/why/WhyMe";
import { NextPage } from "@/components/sections/shared/NextPage";
import { StructuredData, pageData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/why-me",
  "Why Work With Dipika? | Digital Marketer in Delhi",
  "Customized strategies, a creative approach, transparent communication and dedicated support, with a focus on leads, engagement and business growth.",
);

export default function Page() {
  return (
    <>
      <StructuredData data={pageData("/why-me", "Why Me")} />
      <WhyMe />
      <Numbers />
      <Compare />
      <Feature
        label="What to Expect"
        title="You Always Know What Is Happening"
        lead="Good marketing needs trust on both sides. This is how I keep the work clear from the first day."
        art="clipboard"
        flip
        chips={[["calendar", "Clear Plan"], ["check", "Your Approval"]]}
        points={[
          "You get a clear plan before the work begins.",
          "You see the posts, ads, and designs, and can ask for changes.",
          "I explain the results in simple words, both the good and the weak parts.",
          "You talk to me directly when you have a question.",
        ]}
      />
      <More title="A Digital Marketer for Businesses in Delhi">
        <p>
          Every business in Delhi has different customers. A clinic wants appointments, a clothing brand wants orders, and a property dealer wants enquiries. One plan cannot suit them all, so I begin with your goal and choose the Digital Marketing that fits it.
        </p>
        <p>
          I also think you should always know what is being done and why. I explain my suggestions in simple words, without heavy technical terms. If something is not clear, you can ask me directly, because I am the person doing the work. You can read more <Link href="/about">about me and my mission</Link>.
        </p>
        <p>
          Likes and views are nice to see, but calls, messages, and orders matter more to a business. That is why my <Link href="/services">SEO, Website, and WhatsApp API Services</Link> are planned together. Each one should help a visitor take the next step towards you. You can see how I do this in <Link href="/process">my four-step work process</Link>.
        </p>
      </More>
      <ClientNames />
      <Invite art="target" title="Want to See If We Are a Good Fit?" text="Send me a short message about your business. You can ask anything, and there is no need to prepare a full plan." />
      <NextPage href="/process">My Work Process</NextPage>
    </>
  );
}
