/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    // Required so MUI's `styled()` (aliased to @mui/styled-engine-sc) and any
    // direct `styled-components` usage compile with SSR-safe class names.
    styledComponents: true,
  },
  async rewrites() {
    // Dev-time equivalent of the old vite.config.ts proxy: keeps the frontend
    // calling a same-origin `/api/*` path while the real backend listens on
    // NEXT_PUBLIC_API_PROXY_TARGET (defaults to :4000). services/api.ts talks
    // to NEXT_PUBLIC_API_URL directly, so this rewrite only matters if you
    // choose the "/api" base instead of a full origin — see .env.example.
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.NEXT_PUBLIC_API_PROXY_TARGET || 'http://localhost:4000'}/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
