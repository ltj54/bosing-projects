import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  basePath: "/bosing-projects",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
  devIndicators: false,
  poweredByHeader: false,
};

export default config;
