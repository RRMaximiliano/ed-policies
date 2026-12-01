import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const basePath = isProd ? '/ed-policies' : '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  assetPrefix: isProd ? '/ed-policies/' : '',
  // Exposed for plain <a> links to files in public/ (the data downloads), which
  // next/link does not prefix. Read it through BASE_PATH in src/lib/site.ts.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
};

export default nextConfig;
