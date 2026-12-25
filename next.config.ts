import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  cacheComponents: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Tweet images live in the old site's Supabase storage.
    remotePatterns: [{ protocol: "https", hostname: "oyzzgjrefkppqkxjccot.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
  partialPrefetching: true,
  // Files in public/ default to max-age=0, so every page view re-checks each image.
  headers: async () => [
    {
      source: "/:path*.(avif|webp|png|jpg|jpeg|svg|ico)",
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
    },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
