import { ORGANIZATION_ID } from "@/components/common/OrganizationSchema";
import { getCanonicalUrl, SITE_URL } from "@/data/pageSeo";

// FAQPage schema: the SEO team's template (22 Dec 2026), built on the server
// from the same FAQ list the page shows, so it always matches what visitors
// see. A page with no FAQs (or only empty ones) gets no FAQPage block at all,
// never an empty `mainEntity`; when FAQs are added to that list, the block
// appears on the next build with no schema edits.
//
// Wired today: every product page (product.faqs), /contact-us (CONTACT_FAQS)
// and blog posts with an FAQ section. To give another page an FAQ, show the
// questions on the page and render <FaqJsonLd path="/that-page" faqs={list} />
// with the same list, once per page.

const ABOUT_NAME = "Inkarp Instruments Pvt Ltd";

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", "#39": "'", nbsp: " " };

// Plain text for the schema: HTML tags removed (line-break and block tags
// become a space, inline ones like <b> or <a> just go), common entities
// decoded, newlines and runs of spaces collapsed to one space.
export function plainText(value) {
  return String(value ?? "")
    .replace(/<\/?(br|p|div|li|ul|ol|h[1-6]|tr|td|th|table)\b[^>]*>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&(amp|lt|gt|quot|apos|#39|nbsp);/g, (_, name) => ENTITIES[name])
    .replace(/\s+/g, " ")
    .trim();
}

// "/products//x/" -> "/products/x": one leading slash, no doubled or trailing
// slashes, no query or fragment.
function cleanPath(path) {
  const clean = `/${String(path ?? "").split(/[?#]/)[0]}`.replace(/\/{2,}/g, "/").replace(/(.)\/$/, "$1");
  return clean || "/";
}

// Accepts { question, answer } (products, contact) and { q, a } (blog sections).
export function buildFaqPageJsonLd(path, faqs) {
  const items = (Array.isArray(faqs) ? faqs : [])
    .map((faq) => ({ question: plainText(faq?.question ?? faq?.q), answer: plainText(faq?.answer ?? faq?.a) }))
    .filter((faq) => faq.question && faq.answer);
  if (!items.length) return null;

  const pagePath = cleanPath(path);
  // Same address as the page's canonical tag, so both move together.
  const url = getCanonicalUrl(pagePath);
  const idBase = pagePath === "/" ? `${SITE_URL}/` : url;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${idBase}#faq`,
    url,
    isPartOf: { "@type": "WebPage", "@id": url },
    about: { "@type": "Organization", "@id": ORGANIZATION_ID, name: ABOUT_NAME },
    mainEntity: items.map((faq, index) => ({
      "@type": "Question",
      "@id": `${idBase}#faq-${index + 1}`,
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
