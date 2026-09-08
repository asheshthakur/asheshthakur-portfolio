import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        output: "export",
        images: { unoptimized: true },
        basePath: "/asheshthakur-portfolio",
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
