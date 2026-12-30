import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  // Removed posts answer 410 Gone from their own route handler (see lib/gone.ts).
  // Signups go to the voon.fi newsletter, so there is one subscriber list and one confirmation email.
  async rewrites() {
    return [{ source: "/api/newsletter", destination: "https://voon.fi/api/newsletter/subscribe" }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**"
      }
    ]
  }
};

export default nextConfig;
