import type { NextConfig } from "next";
import { site } from "./src/lib/site";

const config: NextConfig = {
  // Room for a blog photo, which the browser shrinks before sending.
  // inlineCss puts the small stylesheet inside the page, so phones can draw it without a second download.
  experimental: { serverActions: { bodySizeLimit: "4mb" }, inlineCss: true },
  // The write page copies the photos of the ready posts from here.
  outputFileTracingIncludes: { "/write": ["./content/ready-posts/*.jpg"] },
  // The older addresses send visitors and Google to the new one (site.url in src/lib/site.ts).
  // /write is left out, so a post being written there can still be saved.
  redirects: async () =>
    ["dipika-kappa.vercel.app", "dipika-digital-marketer.vercel.app"].map((old) => ({
      source: "/:path((?!write|_next/|blog/photo/).*)",
      has: [{ type: "host" as const, value: old }],
      destination: `${site.url}/:path`,
      permanent: true,
    })),
};

export default config;
