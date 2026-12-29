import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Dipika | Digital Marketer and Web Designer",
  description:
    "Digital marketing, website development, website designing and WhatsApp API solutions to help your business grow online.",
  openGraph: {
    title: "Dipika | Digital Marketing & Web Solutions",
    description: "Let's grow your business digitally!",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={figtree.className}>{children}</body>
    </html>
  );
}
