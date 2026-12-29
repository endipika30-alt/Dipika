import type { NextConfig } from "next";

const config: NextConfig = {
  // Room for a blog photo, which the browser shrinks before sending.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
};

export default config;
