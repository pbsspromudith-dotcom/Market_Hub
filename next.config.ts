import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    cpus: 2,
    workerThreads: false,
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  allowedDevOrigins: ["192.168.1.100"],
};

export default nextConfig;
