import type { NextConfig } from "next";

// Uploaded files are served by the API host, so allow images from it.
const api = new URL(process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1");

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  images: {
    // The local API serves images from localhost, which Next refuses by default
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        protocol: api.protocol === "https:" ? "https" : "http",
        hostname: api.hostname,
        port: api.port,
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
