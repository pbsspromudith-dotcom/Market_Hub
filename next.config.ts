import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    cpus: 2,
    workerThreads: false,
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  allowedDevOrigins: ["192.168.1.100"],
  async redirects() {
    return [
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
