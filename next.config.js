/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required by the multi-stage Dockerfile, which ships .next/standalone.
  output: "standalone",
  poweredByHeader: false,
  experimental: {
    // The app has several root layouts, so unmatched URLs need their own document.
    globalNotFound: true,
    // `next dev` otherwise writes an AGENTS.md into the repo.
    agentUpgrade: false,
  },
  agentRules: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*.(png|jpg|jpeg|gif|webp|avif|svg|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        source: "/:path*.(pdf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              "object-src 'none'",
              // Next injects inline hydration scripts, so a nonce-less CSP must allow them.
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://vitals.vercel-insights.com https://*.vercel.com https://github-contributions-api.jogruber.de",
              "frame-src 'self' https://french.paytonpei.top https://www.youtube-nocookie.com",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
