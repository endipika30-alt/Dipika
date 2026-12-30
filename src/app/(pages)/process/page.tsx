import Link from "next/link";
import { More } from "@/components/sections/shared/More";
import { MarketingServices } from "@/components/sections/process/MarketingServices";
import { Process } from "@/components/sections/process/Process";
import { NextPage } from "@/components/sections/shared/NextPage";
import { StructuredData, pageData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/process",
  "My Digital Marketing Process | Dipika, Delhi",
  "My four-step process for Digital Marketing Services: SEO, Social Media Marketing, Google Ads, and Facebook & Instagram Ads for businesses in Delhi.",
);

export default function Page() {
  return (
    <>
      <StructuredData data={pageData("/process", "Process")} />
      <Process />
      <MarketingServices />
      <More title="A Closer Look at Each Step">
        <p>
          First, I ask about your products or services, your customers, and your area. I also review your website, your Google presence, and your social media pages, if you have them. This shows which <Link href="/services">Digital Marketing Services</Link> can help you first.
        </p>
        <p>
          Next comes the plan. It lists the channels to use, the budget for any ads, and what I need from you, such as your logo, photos, and contact details. Then I start the work and show it to you, so that you can share your feedback.
        </p>
        <p>
          Digital Marketing does not end when a post or an ad goes live. I look at which pages people visit, which ads bring enquiries, and what customers ask on WhatsApp. These answers help us decide what to improve next.
        </p>
        <p>
          If you also need Website Designing or WhatsApp API Solutions, I can plan them together with your marketing. You can find simple tips on my <Link href="/blog">Daily Blog</Link>. To begin with step one, <Link href="/contact">send me your project details</Link>.
        </p>
      </More>
      <NextPage href="/contact">Let’s Connect</NextPage>
    </>
  );
}
