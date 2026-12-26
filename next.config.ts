import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: 'export',
  images: { unoptimized: true },
  basePath: '/chea',
  // Allows development access from this LAN device.
  // Update this IP if your computer's local IP changes.
  allowedDevOrigins: ['192.168.31.42'],
};

export default nextConfig;
