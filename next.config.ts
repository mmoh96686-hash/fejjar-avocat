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
  // TEST_RESEAU_LOCAL=1 : un build pour essayer le site sur un téléphone du même Wi-Fi, en http
  // (sans cette directive, le navigateur n'irait pas chercher les feuilles et scripts en https).
  // Jamais défini en production : le site en ligne garde la directive.
  ...(isDev || process.env.TEST_RESEAU_LOCAL === "1" ? [] : ["upgrade-insecure-requests"]),
].join("; ");

// L'espace d'administration (Keystatic) parle à Keystatic Cloud et à GitHub depuis le navigateur :
// une politique à part, limitée à /keystatic, qui n'est jamais indexé.
const adminSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://avatars.githubusercontent.com https://raw.githubusercontent.com https://keystatic.cloud https://*.keystatic.cloud",
  "font-src 'self' data:",
  `connect-src 'self' https://api.keystatic.cloud https://keystatic.cloud https://api.github.com https://github.com${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://github.com https://keystatic.cloud",
  "frame-ancestors 'none'",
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
    const autres = securityHeaders.filter((h) => h.key !== "Content-Security-Policy");
    const admin = [
      { key: "Content-Security-Policy", value: adminSecurityPolicy },
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      ...autres,
    ];
    return [
      { source: "/:path((?!keystatic).*)", headers: securityHeaders },
      { source: "/keystatic", headers: admin },
      { source: "/keystatic/:path*", headers: admin },
    ];
  },
  async redirects() {
    return [
      // l'adresse simple de l'espace d'administration
      { source: "/admin", destination: "/keystatic", permanent: false },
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
