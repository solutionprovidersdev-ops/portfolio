import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
    cacheComponents / partialPrefetching are OFF deliberately.

    @opennextjs/cloudflare cannot currently run Cache Components on Workers —
    the reported failure is requests that hang and then 500, which is the worst
    kind of bug to meet in production. They also buy this site nothing: it is a
    single static page with one server action, so there are no route
    transitions for partial prefetching to accelerate and nothing dynamic for
    cache components to segment. (partialPrefetching requires cacheComponents,
    so the two switch together or the build fails.)
  */
  images: {
    /*
      next/image's optimiser does not run on Workers without a Cloudflare
      Images binding, which is a paid product past its free allowance. For ONE
      portrait that is not a trade worth making, so the file is served as-is —
      pre-sized to 600x800 and encoded once at build time rather than resized
      per request.
    */
    unoptimized: true,
  },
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
