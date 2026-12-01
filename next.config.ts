import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const basePath = isProd ? '/ed-policies' : '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  assetPrefix: isProd ? '/ed-policies/' : '',
  // Client fetches of the static data files (src/lib/data.ts) need the basePath;
  // Next adds it to links and assets but not to fetch().
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
};

export default nextConfig;
