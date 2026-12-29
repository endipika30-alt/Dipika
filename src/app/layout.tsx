import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

/**
 * Josefin Sans, drawn 13% larger because its small letters are tiny,
 * and moved down a little so labels sit in the middle of buttons.
 */
const josefin = localFont({
  src: "./fonts/JosefinSans.woff2",
  weight: "100 700",
  display: "swap",
  declarations: [
    { prop: "size-adjust", value: "113%" },
    { prop: "ascent-override", value: "87%" },
    { prop: "descent-override", value: "21%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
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
      <body className={josefin.className}>{children}</body>
    </html>
  );
}
