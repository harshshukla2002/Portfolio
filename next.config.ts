import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow images from any HTTPS host so swapping logo URLs never needs a
    // config change. Fine for a portfolio that pulls logos from various CDNs.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    // Allow remote SVG logos (anugraha, svgrepo, worldvectorlogo, etc.) to be
    // served by next/image, with a locked-down CSP so they can't execute.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  devIndicators: false,
};

export default nextConfig;
