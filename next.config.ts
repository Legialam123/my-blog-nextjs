import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    // ensure Turbopack uses this folder as the project root
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
