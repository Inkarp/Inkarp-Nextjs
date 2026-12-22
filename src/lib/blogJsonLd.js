import { ORGANIZATION_ID } from "@/components/common/OrganizationSchema";
import { SITE_URL } from "@/data/pageSeo";
import { absoluteUrl, jsonLdHtml } from "@/lib/jsonLd";

// BlogPosting schema for every /blogs/<slug> page: the SEO team's template
// (22 Dec 2026) filled on the server from the post's own data in
// src/data/blogs.js, so every post, old or new, gets it automatically. A field
// with no data is left out, never filled with a placeholder.
//
// Where each field comes from:
// - headline / description / articleSection: the post's title, excerpt (the
//   same text as the page's meta description) and category.
// - image: the post's cover image, as one absolute URL with a single slash.
// - datePublished: the post's date. dateModified: only when the post has a
//   `modified` date ("YYYY-MM-DD"); none do yet, so it is left out for now.
// - about: the post's first tag, its main topic.
// - author / publisher: the company, linked by @id to the company schema in the
//   site layout.

const AUTHOR_NAME = "Inkarp Instruments Pvt Ltd";

// "2025-07-19" or a full ISO date-time; anything else is left out.
function isoDate(value) {
  const text = String(value ?? "").trim();
  return /^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2})?)?$/.test(text) ? text : null;
}

function clean(value) {
  const text = String(value ?? "").trim();
  return text || null;
}

export function buildBlogPostingJsonLd(post) {
  const url = `${SITE_URL}/blogs/${post.slug}`;
  const image = absoluteUrl(post.image);
  const published = isoDate(post.date);
  const modified = isoDate(post.modified);
  const description = clean(post.excerpt);
  const section = clean(post.category);
  const topic = (post.tags ?? []).map(clean).find(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#blogposting`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: clean(post.title),
    url,
    ...(image ? { image: [image] } : {}),
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    ...(description ? { description } : {}),
    ...(section ? { articleSection: section } : {}),
    author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: AUTHOR_NAME },
    publisher: { "@id": ORGANIZATION_ID },
    ...(topic ? { about: [{ "@type": "Thing", name: topic }] } : {}),
  };
}

export function blogPostingJsonLdHtml(post) {
  return jsonLdHtml(buildBlogPostingJsonLd(post));
}
