import Link from "next/link";
import { More } from "@/components/sections/shared/More";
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
      <More title="What happens at each step">
        <p>
          First, I ask about your products or services, your customers, and your area. I also look at your website, your Google presence, and your social media pages, if you have them. This shows what is already working and what is missing.
        </p>
        <p>
          Next comes the plan. It lists what to do first, which pages or ads are needed, and what I need from you, such as your logo, photos, and contact details. Then I start the work, whether it is one of my <Link href="/services">website designing services</Link>, SEO, social media marketing, or a WhatsApp API setup, and I show it to you so that you can share your feedback.
        </p>
        <p>
          Digital marketing doesn&rsquo;t end on the day a website goes live. I look at which pages people visit, which ads bring enquiries, and what customers ask on WhatsApp. These answers help us decide what to improve next. You can find simple tips on my <Link href="/blog">digital marketing blog</Link>, and to begin with step one, <Link href="/contact">send me your project details</Link>.
        </p>
      </More>
      <NextPage href="/contact">Let’s Connect</NextPage>
    </>
  );
}
