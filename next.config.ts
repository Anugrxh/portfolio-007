import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output for slim Docker images
  output: "standalone",

  // Compress responses
  compress: true,

  // Strict production source maps off; React strict on
  reactStrictMode: true,

  // Allow next/image future-proofing — no remote images in use today.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
