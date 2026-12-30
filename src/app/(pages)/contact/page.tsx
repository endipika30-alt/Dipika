import Link from "next/link";
import { More } from "@/components/sections/shared/More";
import { Contact } from "@/components/sections/contact/Contact";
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
    </>
  );
}
