import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enrolment happens on the registration site; send old /enroll links and bookmarks there
  async redirects() {
    return [
      {
        source: "/enroll",
        destination: process.env.NEXT_PUBLIC_REGISTER_URL || "https://register.bonwiretechlab.com",
        permanent: false,
      },
    ];
  },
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
