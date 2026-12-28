import { NextResponse } from "next/server";
import { LEGACY_REDIRECTS } from "@/data/legacyRedirects.mjs";

/**
 * One-step 301s (SEO go-live, 18 Dec 2026). Every address that is not the
 * page's final address goes to it in a single 301, never a chain:
 * - old addresses from the old React site and the older PHP site
 *   (src/data/legacyRedirects.mjs), whatever their case or trailing slash;
 * - anything else under an old section with no single page left
 *   (/verticals/…, /insights-and-updates/…) to that section's new home;
 * - addresses with capital letters to the lower-case address;
 * - a trailing slash to the address without it (next.config.mjs sets
 *   skipTrailingSlashRedirect so Next.js does not add a 308 of its own first);
 * - on inkarp.co.in, www and http to https://inkarp.co.in, in that same step.
 * Other hosts (the test server, localhost) keep their own host, so the same
 * rules can be checked there before the domain moves.
 */

const SITE_HOST = "inkarp.co.in";
const SITE_HOSTS = new Set([SITE_HOST, `www.${SITE_HOST}`]);

const LEGACY_SECTIONS = [
  ["/verticals/", "/products"],
  ["/insights-and-updates/blogs/", "/blogs"],
  ["/insights-and-updates/events/", "/events"],
  ["/insights-and-updates/", "/blogs"],
];

// Addresses whose capitals are data, not page names (session ids, PDF file names).
const KEEP_CASE = /^\/solution-finder\/results\/|\.pdf$/i;

const firstHeader = (request, name) => request.headers.get(name)?.split(",")[0].trim();

export function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const host = (firstHeader(request, "x-forwarded-host") ?? firstHeader(request, "host") ?? "").toLowerCase().replace(/:\d+$/, "");
  // Only an explicit "X-Forwarded-Proto: http" from nginx counts as http. The
  // app itself always listens on plain http, so falling back to the request's
  // own protocol would send every https page to itself in an endless loop
  // whenever nginx leaves the header out.
  const proto = firstHeader(request, "x-forwarded-proto");
  const onSite = SITE_HOSTS.has(host);

  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;
  let key;
  try {
    key = decodeURIComponent(trimmed).toLowerCase();
  } catch {
    key = trimmed.toLowerCase();
  }

  let target = LEGACY_REDIRECTS[key] ?? LEGACY_SECTIONS.find(([prefix]) => key.startsWith(prefix))?.[1];
  if (!target && !KEEP_CASE.test(trimmed) && trimmed !== trimmed.toLowerCase()) target = trimmed.toLowerCase() + search;
  if (!target && trimmed !== pathname) target = trimmed + search;

  const wrongHost = onSite && (host !== SITE_HOST || proto === "http");
  const destination = target ?? pathname + search;
  if (!wrongHost && destination === pathname + search) return NextResponse.next();

  return NextResponse.redirect(new URL(destination, onSite ? `https://${SITE_HOST}` : request.nextUrl.origin), 301);
}

// Pages only: not Next.js files, API routes, or files with an extension (an
// old .php or .html address is still matched). The old site kept its PDFs at the
// top level and in /ProductProfile, so only those two places are matched for
// PDFs; this site's own PDFs (/assets, /catalogues) never come through here.
export const config = {
  matcher: [
    "/:file([^/]+\\.pdf)",
    "/:folder([Pp]roduct[Pp]rofile)/:file([^/]+\\.pdf)",
    "/((?!_next/|api/|assets/|.*\\.(?:png|jpe?g|webp|avif|gif|svg|ico|css|js|mjs|map|txt|xml|json|woff2?|ttf|otf|mp4|webm|mp3|pdf|zip)$).*)",
  ],
};
