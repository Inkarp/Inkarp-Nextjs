import { searchPosts, toBlogSearchResult } from "@/lib/blogSearch";
import { findCatalogProducts } from "@/lib/productsCatalogPage";

// The catalogue lives here rather than in the browser. Matching runs against the
// full product records — specs, FAQs, synonyms and all — so results are exactly
// what a client-side search would have produced, without shipping 9.5 MB to
// every visitor to read one page.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_LIMIT = 24;
// Blog posts shown in the header search (with ?blogs=1); the rest are one click
// away on /blogs?q=….
const BLOG_LIMIT = 6;

/** Only the fields the results list renders. */
function toResult(product) {
  return {
    name: product.name,
    slug: product.slug,
    href: product.href || `/products/${product.slug}`,
    principalName: product.principalName ?? "",
    principalSlug: product.principalSlug ?? "",
    countryOfOrigin: product.countryOfOrigin ?? "",
    industry: product.industry ?? "",
  };
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim();
  const limit = Math.min(Number(searchParams.get("limit")) || 12, MAX_LIMIT);
  // Only the header search asks for blogs; the contact form's product
  // suggestions use this route too and get products alone, as before.
  const withBlogs = searchParams.get("blogs") === "1";

  if (query.length < 2) {
    return Response.json({
      success: true,
      query,
      total: 0,
      results: [],
      ...(withBlogs ? { blogQuery: query, blogTotal: 0, blogs: [] } : {}),
    });
  }

  const { products: matches, correctedTo, closest } = findCatalogProducts({
    q: query,
    exact: searchParams.get("exact") === "1",
    brands: searchParams.getAll("brand"),
    industries: searchParams.getAll("industry"),
    applications: searchParams.getAll("application"),
  });
  // The blogs too fall back on the corrected spelling.
  const blogQuery = withBlogs && correctedTo && !searchPosts(query).length ? correctedTo : query;
  const blogMatches = withBlogs ? searchPosts(blogQuery) : [];

  return Response.json({
    success: true,
    query,
    // The spelling searched for instead ("rotry" → "rotary"), if any.
    correctedTo,
    // No product has every word; these are named after the most of them.
    closest,
    // The full count, so the caller can say "showing 12 of 40" and log honestly.
    total: matches.length,
    results: matches.slice(0, limit).map(toResult),
    ...(withBlogs
      ? { blogQuery, blogTotal: blogMatches.length, blogs: blogMatches.slice(0, BLOG_LIMIT).map(toBlogSearchResult) }
      : {}),
  });
}
