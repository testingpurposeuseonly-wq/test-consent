import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/old-home",
        destination: "/dashboard?from=next-config",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
