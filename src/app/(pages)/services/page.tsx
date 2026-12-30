import Link from "next/link";
import { More } from "@/components/sections/shared/More";
import { Services } from "@/components/sections/services/Services";
import { NextPage } from "@/components/sections/shared/NextPage";
import { StructuredData, pageData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services",
  "Digital Marketing & Website Services in Delhi | Dipika",
  "SEO, Social Media Marketing, Google Ads, Facebook & Instagram Ads, Website Development, Website Designing, and WhatsApp API Solutions in Delhi.",
);

export default function Page() {
  return (
    <>
      <StructuredData data={pageData("/services", "Services", "services")} />
      <Services />
      <More title="Digital Marketing and Website Services in Delhi">
        <p>
          If people can&rsquo;t find you on Google, start with <Link href="/services/digital-marketing">SEO and Digital Marketing</Link>. I work on the words, titles, and pages of your website so that search engines understand what you offer. Google Ads and Facebook and Instagram Ads are useful when you want to reach people in a chosen area, such as Delhi, while your SEO is still growing.
        </p>
        <p>
          If you don&rsquo;t have a website, or your old one is hard to use on a phone, begin with <Link href="/services/website-designing">Website Designing</Link> and <Link href="/services/website-development">Website Development</Link>. Design decides how the pages look and read. Development turns that design into a working website, from a single landing page to an online store.
        </p>
        <p>
          If you answer the same questions on WhatsApp every day, <Link href="/services/whatsapp-api-solutions">WhatsApp API Solutions</Link> can help. They can send automatic replies, order updates, and reminders to customers who have agreed to get them. Not sure where to begin? Read <Link href="/why-me">why you should work with me</Link> and <Link href="/process">how my work process works</Link>, or <Link href="/contact">contact me on WhatsApp or by email</Link>, and I will suggest a first step.
        </p>
      </More>
      <NextPage href="/why-me">Why Choose Me?</NextPage>
    </>
  );
}
