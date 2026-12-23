import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  outputFileTracingRoot: path.resolve(import.meta.dirname),
  basePath: "/demos/schreinerei",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
