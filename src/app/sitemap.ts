import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { publishedPosts } from "@/lib/blog/posts";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

/** Tells Google about every page and post. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const posts = await publishedPosts();
  return [
    { url: site.url },
    ...["about", "services", "work", "why-me", "process", "contact"].map((page) => ({ url: `${site.url}/${page}` })),
    ...services.map(({ slug }) => ({ url: `${site.url}/services/${slug}` })),
    { url: `${site.url}/blog`, lastModified: posts[0]?.publishedAt },
    ...posts.map((p) => ({ url: `${site.url}/blog/${encodeURIComponent(p.slug)}`, lastModified: p.updatedAt })),
  ];
}
