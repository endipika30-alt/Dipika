import Link from "next/link";
import { Cards, Feature, Invite } from "@/components/sections/shared/Blocks";
import { More } from "@/components/sections/shared/More";
import { NextPage } from "@/components/sections/shared/NextPage";
import { Work } from "@/components/sections/work/Work";
import { StructuredData, pageData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work",
  "My Work and Clients | Dipika, Digital Marketer in Delhi",
  "See the businesses Dipika has worked with on Digital Marketing, including travel, healthcare, car care, education and social causes, with links to their websites.",
);

export default function Page() {
  return (
    <>
      <StructuredData data={pageData("/work", "My Work")} />
      <Work />
      <Cards
        label="My Approach"
        title="Every Business Needs a Different Plan"
        lead="People choose a holiday, a clinic, and a car studio in very different ways. This is how I think about each field."
        items={[
          ["plane", "Travel", "People compare places and dates for days. Good photos, clear packages, and quick replies matter most."],
          ["health", "Healthcare", "Patients look for trust. Simple information, a proper Google profile, and easy booking help them decide."],
          ["car", "Car Care", "The finish sells the service. Photos, short videos, and local search bring nearby car owners."],
          ["book", "Education and Non-Profit", "Stories come first. Regular updates show people the cause and how they can support it."],
          ["shop", "Local Shops", "Nearby customers search on the phone. Correct timings, location, and photos on Google are a good start."],
          ["cart", "Online Stores", "Clear product photos, honest details, and an easy checkout turn visitors into buyers."],
        ]}
      />
      <More title="Digital Marketing for Different Kinds of Businesses">
        <p>
          My clients come from very different fields. One plans holidays, one runs a skin and hair clinic, one looks after cars, and one brings influencers and creators together. Their customers are different too, so the same marketing plan would not suit all of them.
        </p>
        <p>
          That is why I first try to understand the business and the people it wants to reach. You can read about this in <Link href="/process">my four-step work process</Link>, and see what I offer on my <Link href="/services/digital-marketing">Digital Marketing Services</Link> page.
        </p>
        <p>
          Is your business in a field that is not on this list? That is not a problem. Tell me what you sell and who your customers are, and I will suggest where to begin. You can <Link href="/contact">message me on WhatsApp or send an email</Link> at any time.
        </p>
      </More>
      <Feature
        label="You Could Be Next"
        title="Let’s Add Your Business to This Page"
        lead="Your business can be small, new, or many years old. What matters is a clear goal."
        art="shop"
        chips={[["map", "Local Customers"], ["star", "Your Brand"]]}
        points={[
          "Tell me what you sell and where your customers live.",
          "Share your website or social media page, if you have one.",
          "Tell me what you have already tried.",
        ]}
      />
      <Invite art="megaphone" title="Have a Business You Want to Grow?" text="Send me a message with your business name and your city. We can begin with a simple conversation." />
      <NextPage href="/why-me">Why Choose Me?</NextPage>
    </>
  );
}
