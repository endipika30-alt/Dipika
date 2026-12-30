import { notFound } from "next/navigation";
import { content } from "@/components/sections/services/content";
import { ServicePage } from "@/components/sections/services/ServicePage";
import { NextPage } from "@/components/sections/shared/NextPage";
import { StructuredData, pageMeta, serviceData } from "@/lib/seo";
import { services } from "@/lib/services";

type Props = { params: Promise<{ service: string }> };

/** Only the four services have a page. Any other address shows "not found". */
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ service: slug }));

async function find(params: Props["params"]) {
  const { service: slug } = await params;
  return services.find((s) => s.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await find(params);
  return pageMeta(`/services/${slug}`, ...content[slug].meta);
}

export default async function Page({ params }: Props) {
  const service = await find(params);
  return (
    <>
      <StructuredData data={serviceData(service)} />
      <ServicePage service={service} />
      <NextPage href="/contact">Let’s Connect</NextPage>
    </>
  );
}
