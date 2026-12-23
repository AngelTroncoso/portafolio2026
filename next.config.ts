import type { NextConfig } from "next";

const buildMode = process.env.BUILD_MODE;

const nextConfig: NextConfig = {
  output: buildMode === "export" ? ("export" as const) : ("standalone" as const),
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  transpilePackages: ["three"],
};

export default nextConfig;
