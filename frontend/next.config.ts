import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: process.env.NODE_ENV === "production" ? "export" : undefined,
    allowedDevOrigins: ["100.64.3.3"],
    agentRules: false,
    experimental: { agentUpgrade: false },
};

export default nextConfig;
