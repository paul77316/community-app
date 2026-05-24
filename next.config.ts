import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Local images work automatically! 
     You only need remotePatterns if you use https:// external links. */
  images: {
    // Keep this empty if all images are in your /public folder
    remotePatterns: [], 
  },
};

export default nextConfig;