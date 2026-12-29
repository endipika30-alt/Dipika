import type { Metadata } from "next";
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
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
