import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const isDev = process.env.NODE_ENV === "development";

// Content Security Policy, "without nonces" variant of the Next.js guide
// (node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md).
// Nonces would force every page into dynamic rendering; here pages stay
// static and scripts are restricted to this origin. Inline scripts remain
// allowed because Next.js injects some for hydration.
// frame-src: Google Maps, loaded on demand on the contact page only.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "frame-src https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  // HSTS is already sent by Vercel for the production domain.
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Domain restructuring (see revision notes): "Divorce" is now folded
      // into "Droit de la famille", and "Droit des affaires" was renamed.
      // 301s preserve any link equity / bookmarks from the previous URLs.
      {
        source: "/domaines/divorce",
        destination: "/domaines/droit-de-la-famille",
        permanent: true,
      },
      {
        source: "/domaines/droit-des-affaires",
        destination: "/domaines/droit-commercial-affaires",
        permanent: true,
      },
      {
        source: "/ar/domaines/divorce",
        destination: "/ar/domaines/droit-de-la-famille",
        permanent: true,
      },
      {
        source: "/ar/domaines/droit-des-affaires",
        destination: "/ar/domaines/droit-commercial-affaires",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
