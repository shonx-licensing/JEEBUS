import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // v2 retired the money hub (pocket money, goals, badges). Their tables
  // and data are untouched; old links and home-screen shortcuts land home.
  async redirects() {
    return ["/money", "/money/:path*", "/goals", "/goals/:path*", "/badges"].map(
      (source) => ({ source, destination: "/", permanent: false }),
    );
  },
};

export default nextConfig;
