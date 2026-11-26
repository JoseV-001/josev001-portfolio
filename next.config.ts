import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: isProd ? '/josev001-portfolio' : '',
  assetPrefix: isProd ? '/josev001-portfolio/' : '',
  trailingSlash: true,
};

export default nextConfig;
