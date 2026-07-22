import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/hr-portfolio",
  assetPrefix: "/hr-portfolio/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
