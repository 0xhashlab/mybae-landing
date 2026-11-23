import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes a plain site to ./out (Vercel or any static host).
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
