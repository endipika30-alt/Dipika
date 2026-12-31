import type { Metadata } from "next";
import { DM_Sans, Sora } from "next/font/google";
import { shareImage } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const textFont = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-site" });
const headlineFont = Sora({ subsets: ["latin"], display: "swap", variable: "--font-headline" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Digital Marketer & Web Designer in Delhi | Dipika",
  description:
    "Dipika is a Digital Marketer in Shalimar Bagh, Delhi, offering SEO, Social Media Marketing, Google Ads, Facebook Ads, websites, and WhatsApp API Solutions.",
  openGraph: {
    title: "Dipika | Digital Marketing & Web Solutions",
    description: "Let's Grow Your Business Digitally!",
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image" },
  // Lets Google show large pictures and longer text from the pages, which helps blog posts in Search and Discover.
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  // Proves to Google Search Console that this site is yours. Keep it, or Google forgets.
  verification: { google: "r1P88bfGeKwr8G-U8Cgr_ThqHOUTmGBHpYZXEFoCqnQ" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${textFont.variable} ${headlineFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
