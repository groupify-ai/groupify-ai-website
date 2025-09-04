/** @type {import('next').NextConfig} */
/** @type {import('constants')} */

import withBundleAnalyzer from "@next/bundle-analyzer";

const nextConfig = {
  reactStrictMode: false,
  redirects: () => {
    return [
      {
        source: "/blog",
        destination: "/blog/page",
        permanent: true,
      },
      {
        source: "/blog/page",
        destination: "/blog/page/1",
        permanent: true,
      },
      {
        source: "/news",
        destination: "/news/page",
        permanent: true,
      },
      {
        source: "/news/page",
        destination: "/news/page/1",
        permanent: true,
      },
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "admin.groupify.ai",
        port: "",
        pathname: "/assets/**",
      },
    ],
  },
  experimental: {
    nextScriptWorkers: true,
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ["@svgr/webpack"],
    });

    return config;
  },
};

export default withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
})(nextConfig);
