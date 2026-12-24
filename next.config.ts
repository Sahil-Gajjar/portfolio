import type { NextConfig } from "next";

// Fully static output, so the site runs on Vercel, GitHub Pages or any host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  agentRules: false,
  images: { unoptimized: true },
};

export default nextConfig;
