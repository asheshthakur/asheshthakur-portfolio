import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: "/asheshthakur-portfolio",
  trailingSlash: true,
};

export default nextConfig;
