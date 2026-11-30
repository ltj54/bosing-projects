import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { previewBasePath as basePath, previewHeader, previewIdentity } from "./scripts/dev-preview.mjs";

const config: NextConfig = {
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
  devIndicators: false,
  poweredByHeader: false,
};

export default function nextConfig(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      ...config,
      headers() {
        return [{ source: "/favicon.ico", headers: [{ key: previewHeader, value: previewIdentity }] }];
      },
      redirects() {
        return [
          {
            source: "/",
            destination: `${basePath}/`,
            basePath: false,
            permanent: false,
          },
        ];
      },
    };
  }

  return { ...config, output: "export" };
}
