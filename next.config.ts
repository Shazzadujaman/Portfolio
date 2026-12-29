import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 is for the portrait, so the hair stays sharp
  images: { qualities: [75, 90] },
};

export default nextConfig;
