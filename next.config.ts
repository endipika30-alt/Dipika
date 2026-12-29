import type { NextConfig } from "next";

const config: NextConfig = {
  // Room for a blog photo, which the browser shrinks before sending.
  // inlineCss puts the small stylesheet inside the page, so phones can draw it without a second download.
  experimental: { serverActions: { bodySizeLimit: "4mb" }, inlineCss: true },
};

export default config;
