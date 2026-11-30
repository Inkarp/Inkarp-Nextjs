/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */

  // A verification build can be sent elsewhere with NEXT_DIST_DIR so it never
  // overwrites the .next directory a running `next dev` is serving from.
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),

  // No redirects on purpose (30 Nov 2026): every address answers as itself.
  // Old-site and moved-page redirects are handled by the SEO team, outside
  // this codebase; the old list is in git history (src/data/legacyRedirects.mjs).
};

export default nextConfig;
