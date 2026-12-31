import Link from "next/link";
import { Path, Questions } from "@/components/sections/shared/Blocks";
import { More } from "@/components/sections/shared/More";
import { Contact } from "@/components/sections/contact/Contact";
import { Enquiry } from "@/components/sections/contact/Enquiry";
import { businessData, StructuredData, pageData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact",
  "Contact Dipika | Digital Marketer in Shalimar Bagh, Delhi",
  "Have a project in mind? Email, call, or WhatsApp Dipika in Shalimar Bagh, Delhi for Digital Marketing, websites, and WhatsApp API Solutions.",
);

export default function Page() {
  return (
    <>
      <StructuredData data={pageData("/contact", "Contact")} />
      <StructuredData data={businessData} />
      <Contact />
      <Enquiry />
      <Path
        label="What Happens Next"
        title="After You Send a Message"
        items={[
          ["chat", "You Say Hello", "Send a WhatsApp message, an email, or call me."],
          ["talk", "We Talk", "I ask about your business, your customers, and your goal."],
          ["pen", "I Suggest a Plan", "You get a clear idea of what to do first and why."],
          ["rocket", "We Begin", "Once you agree, I start the work and keep you informed."],
        ]}
      />
      <More title="What to Include in Your First Message">
        <p>
          You don&rsquo;t need a complete plan before you contact me. Just tell me your business name, what you sell, and where your customers are. If you already have a website or an Instagram page, please send the link too.
        </p>
        <p>
          It also helps me to know what you want most right now. It could be a new website, more enquiries from Google, better Social Media Marketing, or automatic replies on WhatsApp. If you have a budget or a date in mind, mention it so that I can suggest something practical. If you are not sure, look at my <Link href="/services">Digital Marketing and Website Services</Link> first.
        </p>
        <p>
          I am a Digital Marketer based in Shalimar Bagh, Delhi, and you can read <Link href="/about">more about me</Link> or see <Link href="/process">how I work step by step</Link>. WhatsApp and email are easy ways to start, and you can write in Hindi or English. If you would rather talk, call me on the number above.
        </p>
      </More>
      <Questions
        label="Questions"
        title="Good to Know Before You Write"
        items={[
          ["What is the fastest way to reach you?", "WhatsApp is the easiest. You can send photos, links, and voice messages in the same chat, and I can reply with the details."],
          ["Can I write in Hindi?", "Yes. You can write or talk in Hindi or English, whichever is easier for you."],
          ["What if I don’t know what I need?", "That is fine. Tell me the problem, such as few enquiries or an old website, and I will suggest where to start."],
        ]}
      />
    </>
  );
}
