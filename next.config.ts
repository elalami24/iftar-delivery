import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: false,
};
module.exports = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ['fr.pikbest.com'],
  },
};

export default nextConfig;
