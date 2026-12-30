import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { shareImage } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-site" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Digital Marketer & Web Designer in Delhi | Dipika",
  description:
    "Dipika is a Digital Marketer in Shalimar Bagh, Delhi. SEO, Social Media Marketing, Google Ads, Facebook Ads, websites and WhatsApp API Solutions for your business.",
  openGraph: {
    title: "Dipika | Digital Marketing & Web Solutions",
    description: "Let's Grow Your Business Digitally!",
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image" },
  // Proves to Google Search Console that this site is yours. Keep it, or Google forgets.
  verification: { google: "r1P88bfGeKwr8G-U8Cgr_ThqHOUTmGBHpYZXEFoCqnQ" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
