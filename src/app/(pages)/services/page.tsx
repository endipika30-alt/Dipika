import { Services } from "@/components/sections/services/Services";
import { NextPage } from "@/components/sections/shared/NextPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services",
  "Digital Marketing, Website & WhatsApp API Services | Dipika, Delhi",
  "SEO, social media marketing, Google Ads, Facebook and Instagram ads, website development, website designing and WhatsApp API solutions for your business.",
);

export default function Page() {
  return (
    <>
      <Services />
      <NextPage href="/why-me">Why Choose Me?</NextPage>
    </>
  );
}
