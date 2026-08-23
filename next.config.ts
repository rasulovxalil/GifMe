import type { NextConfig } from "next";

const basePath = "/about-us";

const nextConfig: NextConfig = {
  /* config options here */
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  reactCompiler: true,
  images: {
    qualities: [75, 100],
  },
};

export default nextConfig;
