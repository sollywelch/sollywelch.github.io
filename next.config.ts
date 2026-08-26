import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  output: "export",
  // If your repo is NOT username.github.io, uncomment and set your repo name:
  // basePath: "/your-repo-name",
  // assetPrefix: "/your-repo-name/",
  images: {
    unoptimized: true, // required for static export
  },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
