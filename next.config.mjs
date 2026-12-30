import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { PHASE_PRODUCTION_BUILD, PHASE_PRODUCTION_SERVER } from "next/constants.js";

// The commit being built, written into the site so that pages opened before a
// deploy can tell there is a newer version (src/lib/siteUpdate.js).
function siteVersion() {
  try {
    return process.env.SITE_VERSION || execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

// Where the built site is. NEXT_DIST_DIR sends a build elsewhere, so it never
// overwrites the folder a running server is using. The live server has two
// build folders that take turns, and .next-live names the one to run; the
// deploy writes it (.github/workflows/deploy.yml). Anywhere else it is .next.
function buildFolder(phase) {
  if (process.env.NEXT_DIST_DIR) return process.env.NEXT_DIST_DIR;
  if (phase === PHASE_PRODUCTION_SERVER) {
    try {
      return readFileSync(new URL(".next-live", import.meta.url), "utf8").trim() || ".next";
    } catch {
      // No such file: a single build in .next.
    }
  }
  return ".next";
}

/** @returns {import('next').NextConfig} */
const nextConfig = (phase) => ({
  ...(phase === PHASE_PRODUCTION_BUILD ? { env: { SITE_VERSION: siteVersion() } } : {}),

  distDir: buildFolder(phase),

  // Redirects (SEO go-live, 18 Dec 2026): old-site addresses, capital letters,
  // trailing slashes and www/http all go to the final address in one 301, in
  // src/proxy.js (the list: src/data/legacyRedirects.mjs). Next.js's own
  // trailing-slash 308 is off so it cannot add a second step in front.
  skipTrailingSlashRedirect: true,
});

export default nextConfig;
