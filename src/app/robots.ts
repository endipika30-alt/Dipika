import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Lets Google read the site and find the sitemap. /write is kept out of search by its own noindex tag,
 *  which Google can only see if it is not blocked here. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
