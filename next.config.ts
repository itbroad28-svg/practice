import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enables `.next/standalone` — a self-contained production build (app code +
  // only the node_modules it actually needs) that the Docker image copies in,
  // instead of shipping the full node_modules tree.
  output: "standalone",
};

export default nextConfig;
