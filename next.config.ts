import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow local network IP access in dev mode to prevent Turbopack HMR from being blocked
  // and causing blank screen hydration crashes. This is a root configuration option in Next.js.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  allowedDevOrigins: ["localhost:3000", "192.168.31.167:3000", "192.168.31.167"] as any,
};

export default nextConfig;
