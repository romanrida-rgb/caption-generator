import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverActions: {
    bodySizeLimit: '25mb',
  },
} as NextConfig;

export default nextConfig;
