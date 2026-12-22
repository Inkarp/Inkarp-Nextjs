import { SITE_URL } from "@/data/pageSeo";

// Product schema for every /products/<slug> page: step 3 of the SEO team's
// schema plan (22 Dec 2026), their template filled from the product's own data,
// so every product, old or new, gets it automatically. Nothing is invented: a
// field with no data is left out, never filled with a placeholder.
//
// Differences from their template, on purpose:
// - No `offers`: the site shows no prices (their rule: omit offers when no live
//   price is shown).
// - No `seller`: schema.org has no `seller` property on Product (it belongs to
//   Offer), so validators flag it; without offers there is nowhere valid for it.
// - `sku` is the slug: the catalogue has no SKU or model numbers.

const SKIPPED_SPEC_LABELS = new Set(["product name"]);

// "/assets/x y.webp" -> "https://inkarp.co.in/assets/x%20y.webp": one slash
// after the domain, spaces encoded. Absolute URLs are kept as they are.
function absoluteUrl(path) {
  if (!path) return null;
  const value = String(path).trim();
  if (/^https?:\/\//i.test(value)) return encodeURI(value);
  return `${SITE_URL}/${encodeURI(value.replace(/^\/+/, ""))}`;
}

// The page's opening paragraph: the overview, else the hero lead.
function shortDescription(product) {
  if (typeof product.overview === "string" && product.overview.trim()) return product.overview.trim();
  const lead = product.longForm?.heroLead ?? product.longForm?.heroParagraphs?.[0];
  return typeof lead === "string" && lead.trim() ? lead.trim() : product.metaDescription;
}

// "United States of America & France" -> two countries.
function countries(value) {
  return String(value ?? "")
    .split("&")
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => ({ "@type": "Country", name }));
}

// The Technical Specs table as name/value pairs, the way the page shows it:
// a multi-model table labels each value with its column ("L-210 Pro: …"), and a
// row inside a titled sub-table carries that title.
function specProperties(product) {
  const specsSection = product.longForm?.sections?.find(
    (section) => section.key === "specs" || section.eyebrow === "Technical Specs"
  );
  const columns = specsSection?.columns;
  const valueColumns = columns?.length > 2 ? columns.slice(1) : null;
  let group = null;

  return (product.technicalSpecs ?? []).flatMap((row) => {
    if (row.groupTitle) group = row.groupTitle;
    const label = String(row.label ?? "").trim();
    if (!label || SKIPPED_SPEC_LABELS.has(label.toLowerCase())) return [];

    let value;
    if (Array.isArray(row.values)) {
      value = row.values
        .map((cell, index) => {
          const text = String(cell ?? "").trim();
          if (!text) return "";
          return valueColumns?.[index] ? `${valueColumns[index]}: ${text}` : text;
        })
        .filter(Boolean)
        .join("; ");
    } else if (Array.isArray(row.value)) {
      value = row.value.map((cell) => String(cell ?? "").trim()).filter(Boolean).join("; ");
    } else {
      value = String(row.value ?? "").trim();
    }
    if (!value) return [];

    return [{ "@type": "PropertyValue", name: group ? `${group} – ${label}` : label, value }];
  });
}

export function buildProductJsonLd(product) {
  const url = `${SITE_URL}/products/${product.slug}`;
  const images = [
    ...new Set(
      [...(product.images ?? []).map((image) => image?.src ?? image), product.image]
        .map(absoluteUrl)
        .filter(Boolean)
    ),
  ];
  const brandName = product.principalName || product.brand;
  const location = countries(product.countryOfOrigin);
  const properties = specProperties(product);
  const description = shortDescription(product);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    sku: product.slug,
    url,
    ...(images.length ? { image: images } : {}),
    ...(description ? { description } : {}),
    ...(product.category ? { category: product.category } : {}),
    ...(brandName
      ? {
          brand: { "@type": "Brand", name: brandName },
          manufacturer: {
            "@type": "Organization",
            name: brandName,
            ...(location.length ? { location: location.length === 1 ? location[0] : location } : {}),
          },
        }
      : {}),
    ...(properties.length ? { additionalProperty: properties } : {}),
  };
}

// For a <script type="application/ld+json">: "<" escaped so product text can
// never close the script tag early.
export function productJsonLdHtml(product) {
  return JSON.stringify(buildProductJsonLd(product)).replace(/</g, "\\u003c");
}
