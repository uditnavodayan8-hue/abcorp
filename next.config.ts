import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: [
    "https://preview-chat-014e366b-ad95-408d-9380-2f13a74483cc.space.z.ai",
    "*.space.z.ai",
  ],
};

export default nextConfig;
