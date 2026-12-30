import type { Metadata } from "next";
import { Home } from "@/components/home/Home";
import { Shell } from "@/components/layout/Shell";
import { OldLinks } from "@/components/sections/shared/OldLinks";
import { businessData, StructuredData } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <Shell>
      <StructuredData data={businessData} />
      <OldLinks />
      <Home />
    </Shell>
  );
}
