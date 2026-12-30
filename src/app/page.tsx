import type { Metadata } from "next";
import Link from "next/link";
import { More } from "@/components/sections/shared/More";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroBanner } from "@/components/sections/hero/HeroBanner";
import { Explore } from "@/components/sections/explore/Explore";
import { OldLinks } from "@/components/sections/shared/OldLinks";
import { Audience } from "@/components/sections/audience/Audience";
import { CallToAction } from "@/components/sections/cta/CallToAction";
import { businessData, StructuredData } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <StructuredData data={businessData} />
      <OldLinks />
      <Header />
      <main>
        <HeroBanner />
        <Explore />
        <Audience />
        <More title="Your Digital Marketer in Shalimar Bagh, Delhi">
          <p>
            Many people look online before they buy something or visit a shop. They search on Google, open a website, check Instagram, and then send a message on WhatsApp. If your business is missing from these places, a customer can easily choose someone else.
          </p>
          <p>
            I am <Link href="/about">Dipika, a Digital Marketer</Link> in Shalimar Bagh, Delhi. I can design your website, build it, help people find it through SEO and ads, and set up WhatsApp for customer questions. You work with one person for everything, so you don&rsquo;t have to explain your business again and again.
          </p>
          <p>
            You don&rsquo;t need to know technical words to get started. Just tell me what you sell, who your customers are, and what you want more of, such as calls, orders, or visits. Then we can decide which of my <Link href="/services">Digital Marketing and Website Services</Link> to begin with. For simple tips, visit my <Link href="/blog">Daily Blog</Link>.
          </p>
        </More>
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
