const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
const isProduction = process.env.NODE_ENV === "production";

/**
 * Production deployment: build locally, upload .next/standalone (after copy-standalone-assets).
 * Run on server: node server.js (from the standalone folder).
 * Env: NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_API_BASE_URL (set in cPanel Node.js App).
 */
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // Disable during build for low-memory environments (e.g. cPanel shared hosting)
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  transpilePackages: [
    "@formatjs/icu-messageformat-parser",
    "@formatjs/icu-skeleton-parser",
    "@formatjs/fast-memoize",
  ],
  experimental: {
    optimizePackageImports: ["next-intl"],
  },
  // Avoid runtime image optimization on memory-limited servers
  images: {
    unoptimized: process.env.NODE_ENV === "production",
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kabulcargo.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.kabulcargo.com",
        port: "",
        pathname: "/**",
      },
      ...(!isProduction
        ? [
            {
              protocol: "http",
              hostname: "localhost",
              port: "8000",
              pathname: "/media/**",
            },
            {
              protocol: "http",
              hostname: "127.0.0.1",
              port: "8000",
              pathname: "/media/**",
            },
          ]
        : []),
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

module.exports = withNextIntl(nextConfig);
