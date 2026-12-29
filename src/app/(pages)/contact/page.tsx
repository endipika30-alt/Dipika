import { Contact } from "@/components/sections/contact/Contact";
import { businessData, StructuredData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact",
  "Contact Dipika | Digital Marketer in Shalimar Bagh, Delhi",
  "Have a project in mind? Email, call or WhatsApp Dipika in Shalimar Bagh, Delhi for digital marketing, websites and WhatsApp API solutions.",
);

export default function Page() {
  return (
    <>
      <StructuredData data={businessData} />
      <Contact />
    </>
  );
}
