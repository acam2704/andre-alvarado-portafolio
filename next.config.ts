import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  typedRoutes: false,
  images: { qualities: [75, 95] },
};
export default nextConfig;
