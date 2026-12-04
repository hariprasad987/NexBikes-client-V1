import path from "node:path";

import type { NextConfig } from "next";

const sassToolsPath = path.join(process.cwd(), "src/styles/tools").replaceAll("\\", "/");

const nextConfig: NextConfig = {
  // Comma-separated hostnames only, without a protocol or port.
  allowedDevOrigins: (process.env.ALLOWED_DEV_ORIGINS ?? "")
    .split(",")
    .map((hostname) => hostname.trim())
    .filter(Boolean),
  sassOptions: {
    additionalData: `@use "${sassToolsPath}" as *;`,
  },
  experimental: {
    useTypeScriptCli: false,
  },
  images: {
    remotePatterns: [
      {
        hostname: "s3.us-southwest-1.idrivee2.com",
        pathname: "/nexbikes/images/**",
        protocol: "https",
      },
      {
        hostname: "v5.airtableusercontent.com",
        pathname: "/**",
        protocol: "https",
      },
    ],
  },
  typedRoutes: true,
};

export default nextConfig;
