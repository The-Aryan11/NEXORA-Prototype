/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    // Suppress ALL source map warnings
    config.ignoreWarnings = [
      { module: /node_modules/ },
      /Failed to parse source map/,
    ];
    return config;
  },
  transpilePackages: ["three", "react-force-graph-3d", "three-spritetext"],
};

export default nextConfig;