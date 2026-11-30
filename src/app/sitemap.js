import { posts } from "@/data/blogs";
import { catalystCards } from "@/data/catalystCue";
import { pageSeo, SITE_URL } from "@/data/pageSeo";
import { getAllProducts } from "@/data/products/principals";
import { workflowIndustries } from "@/data/homeShowcase";
import { stagesWithSlugs } from "@/data/workflowWheel";

// Every public, indexable page. Pages marked noindex (previews, compare, quote,
// thank-you, Solution Finder results) are left out on purpose.
const MAIN_ROUTES = [...Object.keys(pageSeo), "/solution-finder", "/dexter-ai"];
const LEGAL_ROUTES = ["/privacy-policy", "/terms-and-conditions"];

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

function absoluteUrl(path) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

// Image entries must be absolute and URL-safe (a few product photos have spaces in their names).
function safeEncode(value) {
  try {
    return encodeURI(decodeURI(value)); // decode first so an already-encoded "%20" is not encoded twice
  } catch {
    return encodeURI(value);
  }
}

function imageUrl(src) {
  if (!src || typeof src !== "string") return null;
  if (/^https?:\/\//i.test(src)) return safeEncode(src);
  return `${SITE_URL}${safeEncode(src.startsWith("/") ? src : `/${src}`)}`;
}

// A real date or nothing: a made-up "modified now" on every request teaches
// search engines to ignore lastmod, so pages without a known date leave it out.
function parseDate(value) {
  if (!value) return undefined;
  const monthYear = /^([a-z]+)\s+(\d{4})$/i.exec(String(value).trim());
  if (monthYear) {
    const month = MONTHS.indexOf(monthYear[1].toLowerCase());
    return month === -1 ? undefined : new Date(Date.UTC(Number(monthYear[2]), month, 1));
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

function entry(path, { lastModified, changeFrequency = "weekly", priority = 0.7, images = [] } = {}) {
  const item = { url: absoluteUrl(path), changeFrequency, priority };
  if (lastModified) item.lastModified = lastModified;
  const imageUrls = [...new Set(images.map(imageUrl).filter(Boolean))];
  if (imageUrls.length) item.images = imageUrls;
  return item;
}

export default function sitemap() {
  const mainEntries = MAIN_ROUTES.map((path) =>
    entry(path, {
      changeFrequency: path === "/" ? "daily" : "weekly",
      priority: path === "/" ? 1 : path === "/products" ? 0.9 : 0.8,
    })
  );

  const productEntries = getAllProducts()
    .filter((product) => product?.slug)
    .map((product) =>
      entry(`/products/${product.slug}`, {
        changeFrequency: "weekly",
        priority: 0.8,
        images: [product.image],
      })
    );

  const blogEntries = posts
    .filter((post) => post?.slug)
    .map((post) =>
      entry(`/blog/${post.slug}`, {
        lastModified: parseDate(post.date),
        changeFrequency: "monthly",
        priority: 0.6,
        images: [post.image],
      })
    );

  const magazineEntries = catalystCards
    .filter((card) => card?.slug)
    .map((card) =>
      entry(`/magazine/${card.slug}`, {
        lastModified: parseDate(card.Date),
        changeFrequency: "yearly",
        priority: 0.6,
        images: [card.image],
      })
    );

  const workflowIndustryEntries = workflowIndustries.map((industry) =>
    entry(`/workflows/${industry.cat}`, { changeFrequency: "monthly", priority: 0.7 })
  );

  // One page per workflow stage: nine industries x eight stages.
  const workflowStageEntries = workflowIndustries.flatMap((industry) =>
    stagesWithSlugs(industry.cat).map((stage) =>
      entry(`/workflows/${industry.cat}/${stage.slug}`, { changeFrequency: "monthly", priority: 0.6 })
    )
  );

  const legalEntries = LEGAL_ROUTES.map((path) => entry(path, { changeFrequency: "yearly", priority: 0.3 }));

  // One entry per address, in a stable order.
  const seen = new Set();
  return [
    ...mainEntries,
    ...productEntries,
    ...workflowIndustryEntries,
    ...workflowStageEntries,
    ...blogEntries,
    ...magazineEntries,
    ...legalEntries,
  ].filter((item) => !seen.has(item.url) && seen.add(item.url));
}
