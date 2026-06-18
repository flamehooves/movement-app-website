import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/movement-app-website",
  images: { unoptimized: true },
};

export default nextConfig;
