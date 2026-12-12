import type { NextConfig } from "next";

const buildMode = process.env.BUILD_MODE;

const nextConfig: NextConfig = {
  ...(buildMode === "export"
    ? { output: "export" as const }
    : buildMode === "standalone"
      ? { output: "standalone" as const }
      : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  transpilePackages: ["three"],
};

export default nextConfig;
