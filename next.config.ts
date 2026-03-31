import type { NextConfig } from "next"
import path from "path"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  transpilePackages: ["next-mdx-remote"],
  turbopack: {
    root: path.join(__dirname, "."),
  },
  devIndicators: false,
}

export default nextConfig
