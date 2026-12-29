import Link from "next/link";
import { More } from "@/components/sections/shared/More";
import { Services } from "@/components/sections/services/Services";
import { NextPage } from "@/components/sections/shared/NextPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services",
  "Digital Marketing, Website & WhatsApp API Services | Dipika, Delhi",
  "SEO, social media marketing, Google Ads, Facebook and Instagram ads, website development, website designing and WhatsApp API solutions for your business.",
);

export default function Page() {
  return (
    <>
      <Services />
      <More title="Which service does your business need?">
        <p>
          If people can&rsquo;t find you on Google, start with SEO. I work on the words, titles, and pages of your website so that search engines understand what you offer. Google Ads and Facebook and Instagram ads are useful when you want to reach people in a chosen area, such as Delhi, while your SEO is still growing.
        </p>
        <p>
          If you don&rsquo;t have a website, or your old one is hard to use on a phone, begin with website designing and website development. Designing decides how the pages look and read. Development turns that design into a working website, from a single landing page to an online store.
        </p>
        <p>
          If you answer the same questions on WhatsApp every day, the WhatsApp Business API can help. It can send automatic replies, order updates, and reminders to customers who have agreed to get them. Not sure where to begin? Read <Link href="/why-me">why businesses can choose me</Link> and <Link href="/process">how my work process goes</Link>, or <Link href="/contact">contact me on WhatsApp or email</Link> and I will suggest a first step.
        </p>
      </More>
      <NextPage href="/why-me">Why Choose Me?</NextPage>
    </>
  );
}
