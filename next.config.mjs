/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */

  // A verification build can be sent elsewhere with NEXT_DIST_DIR so it never
  // overwrites the .next directory a running `next dev` is serving from.
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),

  // Redirects (SEO go-live, 18 Dec 2026): old-site addresses, capital letters,
  // trailing slashes and www/http all go to the final address in one 301, in
  // src/proxy.js (the list: src/data/legacyRedirects.mjs). Next.js's own
  // trailing-slash 308 is off so it cannot add a second step in front.
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
