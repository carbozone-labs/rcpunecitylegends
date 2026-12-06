/** @type {import('next').NextConfig} */
// Static export for free static hosting (Cloudflare Pages, GitHub Pages, or cPanel).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\\/+$/, "") ?? "";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  experimental: { optimizePackageImports: ["lucide-react", "framer-motion"] },
};

export default nextConfig;
