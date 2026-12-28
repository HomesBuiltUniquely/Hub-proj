import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  // The new site keeps photos/videos in public/assets. Keep them out of the server bundle.
  outputFileTracingExcludes: {
    "*": ["public/assets/**/*", "public/uploads/**/*"],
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
