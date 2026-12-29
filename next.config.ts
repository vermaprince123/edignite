import type { NextConfig } from "next";
import withPWA from "next-pwa";

const nextConfig: NextConfig = {
  /* config options here */
  // Empty turbopack config to silence warning (next-pwa uses webpack)
  turbopack: {},
  async redirects() {
    return [
      // Short link for flyers and social media
      { source: "/spark", destination: "/be-the-spark", permanent: true },
    ];
  },
};

const pwaConfig = withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

export default pwaConfig(nextConfig);

