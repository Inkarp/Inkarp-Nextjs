import { ORGANIZATION_ID } from "@/components/common/OrganizationSchema";
import { SITE_NAME, SITE_URL } from "@/data/pageSeo";

// The homepage's WebSite block (sitelinks search box). The company block that
// used to sit here moved to the root layout (OrganizationSchema, 22 Dec 2026)
// so it is on every page and never twice on one page; `publisher` points at it.
export default function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { "@id": ORGANIZATION_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/products?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      type="application/ld+json"
    />
  );
}
