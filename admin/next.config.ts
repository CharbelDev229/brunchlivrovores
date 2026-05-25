import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        // We proxy the API to the backend port 3001
        destination: 'http://localhost:4000/api/:path*',
      },
    ];
  },
};

export default nextConfig;
