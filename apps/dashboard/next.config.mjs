/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@drainguard/contracts", "@drainguard/scenario", "@drainguard/agents"]
};

export default nextConfig;
