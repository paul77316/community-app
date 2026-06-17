import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Local images work automatically! 
     You only need remotePatterns if you use https:// external links. */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;