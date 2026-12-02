import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const basePath = isProd ? '/ed-policies' : '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  assetPrefix: isProd ? '/ed-policies/' : '',
  // Next adds the basePath to links and assets but not to fetch() or to plain <a>
  // links to files in public/. Client fetches (src/lib/data.ts) and the data
  // download links (BASE_PATH in src/lib/site.ts) read it from here.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
  // English and Spanish are two root layouts (app/(en), app/(es)), so the 404
  // page has no layout above it; app/global-not-found.tsx renders its own shell.
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
