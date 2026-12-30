import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Home } from "@/components/home/Home";
import { OldLinks } from "@/components/sections/shared/OldLinks";
import { businessData, StructuredData } from "@/lib/seo";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <div className={font.className}>
      <StructuredData data={businessData} />
      <OldLinks />
      <Home look="green" />
    </div>
  );
}
