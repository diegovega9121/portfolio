import { withContentCollections } from "@content-collections/next";
import type { NextConfig } from "next";

const internalRoutes = process.env.INTERNAL_ROUTES === "1";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  // WebKit also applies it to http://localhost, so only on Vercel (ADR-0006)
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), fullscreen=(self), gamepad=(self)",
  },
];

if (process.env.VERCEL_ENV !== "production") {
  securityHeaders.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
}

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // `_folder` is private in App Router; internal routes use `page.dev.tsx` instead
  pageExtensions: internalRoutes ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
  distDir: internalRoutes ? ".next-test" : ".next",
  reactCompiler: true,
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  experimental: { sri: { algorithm: "sha256" } },
  async headers() {
    // React needs eval in `next dev`; production never allows it (SEC-03)
    const headers = isDev
      ? securityHeaders.filter((h) => h.key !== "Content-Security-Policy")
      : securityHeaders;
    return [{ source: "/(.*)", headers }];
  },
};

// Must wrap last: it starts the content build
export default withContentCollections(nextConfig);
