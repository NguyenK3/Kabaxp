import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn-new.topcv.vn", pathname: "/**" },
      { protocol: "https", hostname: "static.topcv.vn", pathname: "/**" },
      { protocol: "https", hostname: "itviec.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
