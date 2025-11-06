import type { NextConfig } from "next";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const nextConfig: NextConfig = {
  // باش يسكت تحذير root ديال turbopack
  turbopack: { root: __dirname },

  // styled-components SSR
  compiler: { styledComponents: { ssr: true, displayName: true } },

  async rewrites() {
    return [
      { source: "/api/:path*",     destination: `${API}/api/:path*` },
      { source: "/sanctum/:path*", destination: `${API}/sanctum/:path*` },
      { source: "/login",          destination: `${API}/login` },
      { source: "/logout",         destination: `${API}/logout` },
    ];
  },
};

export default nextConfig;
