/** @type {import('next').NextConfig} */

// For GitHub Pages PROJECT sites (https://<user>.github.io/<repo>) set
// NEXT_PUBLIC_BASE_PATH="/<repo>" in the build environment. For a USER site
// (https://<user>.github.io) or a custom domain, leave it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Surface lint/type errors at build time rather than silently passing.
  eslint: { ignoreDuringBuilds: false },
  typescript: { ignoreBuildErrors: false },
};

export default nextConfig;
