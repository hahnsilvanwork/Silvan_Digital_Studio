import type { NextConfig } from "next";
const nextConfig: NextConfig = { output: "export", turbopack: { root: process.cwd() }, basePath: "/demos/spurwerk", trailingSlash: true, images: { unoptimized: true } };
export default nextConfig;
