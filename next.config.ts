import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the new site preview out of search results until it launches.
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, follow" }];
    return ["/new", "/new/:path*"].map((source) => ({ source, headers: noindex }));
  },
  async redirects() {
    return [
      {
        source: "/interior-designers-in-bangalore/Calculator",
        destination: "/Calculator",
        statusCode: 301,
      },
    ];
  },
  turbopack: {
    // Force Turbopack to use this project folder as root.
    root: process.cwd(),
  },
  // Blog pages used to read files from public/, which made Next pack videos into the
  // serverless function (~450MB, over Vercel's 250MB limit). Keep public/ out of traces.
  outputFileTracingExcludes: {
    "*": [
      "./public/**/*",
      "public/**/*",
      "./public/assets/**/*",
      "./public/assets/v/**/*",
    ],
    "/new/**": ["./public/**/*", "./public/assets/v/**/*"],
    "/new/blog/**": ["./public/**/*", "./public/assets/v/**/*"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yzmnmgrkugecsfnsmhib.supabase.co",
        pathname: "/storage/v1/object/public/**", // Match Supabase image paths
      },
      {
        protocol: "https",
        hostname: "luylvbilvdxntquphldh.supabase.co",
        pathname: "/storage/v1/object/public/**", // Match Supabase image paths
      },
       {
        protocol: "https",
        hostname: "urmwhawodjntegbbmnls.supabase.co",
        pathname: "/storage/v1/object/public/**", // Match Supabase image paths
      },
      {
        protocol: "https",
        hostname: "tgqcnyhwjfretjmnlmaq.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io',
        pathname: '/k2xcrgitcr/**',
      },
      {
        protocol: 'https',
        hostname: 'hubinterior-quote-2026.s3.ap-south-2.amazonaws.com',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
