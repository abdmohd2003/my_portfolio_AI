import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Small saving on every response, and one less clue about the stack.
  poweredByHeader: false,
  async rewrites() {
    return [
      // The CMS is a single HTML file; Next.js does not map /admin to an index file by itself.
      { source: "/admin", destination: "/admin/index.html" },
      { source: "/admin/import", destination: "/admin/import.html" },
    ];
  },
  async headers() {
    return [
      {
        // Sprite sheet never changes: skip the revalidation round trip.
        source: "/oneko/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;