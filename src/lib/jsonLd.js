import { SITE_URL } from "@/data/pageSeo";

// Shared by the schema (JSON-LD) builders in this folder.

// "/assets/x y.webp" -> "https://inkarp.co.in/assets/x%20y.webp": one slash
// after the domain (never "https://inkarp.co.in//…"), spaces encoded.
// Absolute URLs are kept as they are.
export function absoluteUrl(path) {
  if (!path) return null;
  const value = String(path).trim();
  if (/^https?:\/\//i.test(value)) return encodeURI(value);
  return `${SITE_URL}/${encodeURI(value.replace(/^\/+/, ""))}`;
}

// For a <script type="application/ld+json">: "<" escaped so page text can
// never close the script tag early.
export function jsonLdHtml(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
