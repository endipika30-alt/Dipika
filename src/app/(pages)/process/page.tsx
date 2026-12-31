import Link from "next/link";
import { Feature, Invite, Questions } from "@/components/sections/shared/Blocks";
import { More } from "@/components/sections/shared/More";
import { Exchange } from "@/components/sections/process/Exchange";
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
      <Exchange />
      <Feature
        label="Staying in Touch"
        title="No Guessing Between the Steps"
        lead="You should never have to wonder what is happening with your project."
        art="phone"
        chips={[["chat", "Quick Questions"], ["phone", "Detailed Talks"]]}
        points={[
          "WhatsApp is best for quick questions and sharing photos.",
          "A call is better for planning and bigger decisions.",
          "Email keeps files and important details in one place.",
          "You can write to me in Hindi or English.",
        ]}
      />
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
      <Questions
        label="Questions"
        title="Questions About the Process"
        items={[
          ["How long does each step take?", "It depends on the service and on how quickly we have your photos, text, and feedback. A single landing page is faster than an online store. I will discuss the time with you while planning."],
          ["What if I don’t like a design or a post?", "Tell me what does not feel right. Your feedback is part of the third step, so the work can be changed before it goes live."],
          ["Do I have to write the content myself?", "You know your business best, so I need the basic facts from you. I can then turn them into clear posts, ads, and page text."],
          ["What happens after the work goes live?", "We look at how people respond. Then I suggest what to improve, what to stop, and what to try next."],
        ]}
      />
      <Invite title="Ready for Step One?" text="Step one is only a conversation. Tell me about your business, your customers, and your goal." />
      <NextPage href="/contact">Let’s Connect</NextPage>
    </>
  );
}
