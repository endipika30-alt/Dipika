import Link from "next/link";
import { More } from "@/components/sections/shared/More";
import { NextPage } from "@/components/sections/shared/NextPage";
import { Work } from "@/components/sections/work/Work";
import { StructuredData, pageData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work",
  "My Work and Clients | Dipika, Digital Marketer in Delhi",
  "See the businesses Dipika has worked with on Digital Marketing, including travel, healthcare, car care and education, with links to their websites.",
);

export default function Page() {
  return (
    <>
      <StructuredData data={pageData("/work", "My Work")} />
      <Work />
      <More title="Digital Marketing for Different Kinds of Businesses">
        <p>
          My clients come from very different fields. One plans holidays, one runs a skin and hair clinic, one looks after cars, and one helps children study. Their customers are different too, so the same marketing plan would not suit all of them.
        </p>
        <p>
          That is why I first try to understand the business and the people it wants to reach. You can read about this in <Link href="/process">my four-step work process</Link>, and see what I offer on my <Link href="/services/digital-marketing">Digital Marketing Services</Link> page.
        </p>
        <p>
          Is your business in a field that is not on this list? That is not a problem. Tell me what you sell and who your customers are, and I will suggest where to begin. You can <Link href="/contact">message me on WhatsApp or send an email</Link> at any time.
        </p>
      </More>
      <NextPage href="/why-me">Why Choose Me?</NextPage>
    </>
  );
}
