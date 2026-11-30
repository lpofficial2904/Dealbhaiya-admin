export default {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { proxyClientMaxBodySize: "12mb" },
  async rewrites() {
    return [{ source: "/admin/:section*", destination: "/admin" }];
  },
};
