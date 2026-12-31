import Link from "next/link";
import { Cards, Feature, Invite, Questions } from "@/components/sections/shared/Blocks";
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
      <Cards
        label="Not Sure Where to Begin?"
        title="Find the Right Service for Your Problem"
        lead="Start with the problem you want to solve today. You can add more services later."
        items={[
          ["search", "“People Can’t Find Me on Google”", "Begin with Digital Marketing. SEO works on your Google presence, and ads can bring visitors sooner."],
          ["globe", "“I Don’t Have a Website”", "Begin with Website Development. You get a place of your own where customers can learn about you."],
          ["pen", "“My Website Looks Old”", "Begin with Website Designing. A fresh and simple layout makes your business look more professional."],
          ["chat", "“I Can’t Reply to Every Message”", "Begin with WhatsApp API Solutions. Common questions can get an automatic reply at any time."],
        ]}
      />
      <Feature
        label="Better Together"
        title="Four Services That Support Each Other"
        lead="Each service is useful alone. Together, they help a visitor become a customer."
        art="laptop"
        chips={[["click", "Google Ads"], ["globe", "Your Website"]]}
        points={[
          "SEO, social media, and ads bring people to you.",
          "A good design helps them understand your offer quickly.",
          "A well-built website makes it easy to call, order, or book.",
          "WhatsApp keeps the conversation going after the visit.",
        ]}
      />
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
      <Questions
        label="Questions"
        title="Before You Choose a Service"
        items={[
          ["Can I take only one service?", "Yes. You can begin with a single service and add another one when you need it."],
          ["How much does it cost?", "It depends on the work, such as the number of pages, the number of posts, or the size of the campaign. Tell me what you need and I will share the details for your project."],
          ["I already have a website. Can you still help?", "Yes. Share the link with me. I can look at the design, the content, and how it appears on Google, and suggest what to improve first."],
          ["Which service should a new business start with?", "It depends on how your customers find you. Many new businesses need a simple website and an active social media page first. Send me a message and we can decide together."],
        ]}
      />
      <Invite art="chat" title="Still Not Sure Which Service You Need?" text="Describe your problem in your own words, in Hindi or English. I will suggest a simple first step." />
      <NextPage href="/work">My Work</NextPage>
    </>
  );
}
