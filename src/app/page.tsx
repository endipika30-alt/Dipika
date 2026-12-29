import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroBanner } from "@/components/sections/hero/HeroBanner";
import { About } from "@/components/sections/about/About";
import { Services } from "@/components/sections/services/Services";
import { WhyMe } from "@/components/sections/why/WhyMe";
import { Process } from "@/components/sections/process/Process";
import { Audience } from "@/components/sections/audience/Audience";
import { CallToAction } from "@/components/sections/cta/CallToAction";
import { Contact } from "@/components/sections/contact/Contact";
import { businessData, StructuredData } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <StructuredData data={businessData} />
      <Header />
      <main>
        <HeroBanner />
        <About />
        <Services />
        <WhyMe />
        <Process />
        <Audience />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
