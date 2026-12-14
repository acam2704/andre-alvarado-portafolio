import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  typedRoutes: false,
  allowedDevOrigins: ["192.168.0.37"],
  images: { qualities: [75, 95] },
};
export default nextConfig;
