import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  distDir: process.env.PORTFOLIO_LOCAL_PREVIEW === 'true' ? 'out-local' : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
