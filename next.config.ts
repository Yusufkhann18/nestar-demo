import type { NextConfig } from "next";

const api = new URL(process.env.NESTAR_API_URL || "http://127.0.0.1:3007")
  .origin;

const config: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  async rewrites() {
    return [
      { source: "/graphql", destination: api + "/graphql" },
      { source: "/uploads/:path*", destination: api + "/uploads/:path*" },
    ];
  },
};
export default config;
