import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Compile the shared workspace package (it ships TypeScript source)
  transpilePackages: ["@kreegreens/shared"],
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
