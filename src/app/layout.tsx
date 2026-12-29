import type { Metadata } from "next";
import { shareImage } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Digital Marketer & Web Designer in Delhi | Dipika",
  description:
    "Dipika is a digital marketer in Shalimar Bagh, Delhi. SEO, social media, Google and Facebook ads, websites and WhatsApp API solutions for your business.",
  openGraph: {
    title: "Dipika | Digital Marketing & Web Solutions",
    description: "Let's grow your business digitally!",
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
