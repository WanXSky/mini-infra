import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    allowedDevOrigins: ["http://note.onokosy.biz.id", "https://note.onokosy.biz.id"]
  }
};

export default nextConfig;
