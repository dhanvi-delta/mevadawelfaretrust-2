import type { NextConfig } from "next";

/**
 * Legacy URLs from the old ASP.NET / HTML website are permanently
 * redirected to their new equivalents so existing bookmarks, printed
 * letters and search results keep working.
 */
const legacyRedirects: Array<[string, string]> = [
  ["/index.aspx", "/"],
  ["/index.html", "/"],
  ["/AboutUs.html", "/about"],
  ["/MemberList.aspx", "/members"],
  ["/Executivegroup.html", "/trustees"],
  ["/CollectionCenter.html", "/collection-centers"],
  ["/gallery.html", "/gallery"],
  ["/ContactUs.html", "/contact"],
];

/**
 * Security headers for every page (HTTPS / HSTS is already set by Vercel).
 * The Content-Security-Policy only blocks framing, plugins, <base> tricks and posting forms to
 * other sites; it leaves scripts and styles alone, which Next.js and the Google Fonts / Maps
 * embeds need.
 */
const securityHeaders = [
  // No other site may show these pages inside a frame (stops look-alike "clickjacking" pages).
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
  },
  // Files are only used as the type the server says they are.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites see only "mevadawelfaretrust.com", never the page address.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site never needs the camera, microphone or location.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // Pages opened from here cannot reach back into this tab.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  /**
   * The practice copy of the payment page (sample data, no real payment) is a static page in
   * public/pay-online-practice/, made by scripts/practice-page.mjs. This serves it at a clean address.
   */
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    return [{ source: "/pay-online-practice", destination: "/pay-online-practice/index.html" }];
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
