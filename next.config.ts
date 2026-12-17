import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Portfolio images rarely change, so keep optimized copies cached for 31 days
    // instead of the 4-hour default; otherwise the server keeps re-shrinking the
    // large PNGs and visitors get slow first loads.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
