import { ORGANIZATION_ID } from "@/components/common/OrganizationSchema";
import { SITE_URL } from "@/data/pageSeo";

// The WebSite schema, homepage only: step 2 of the SEO team's schema plan
// (22 Dec 2026), their code word for word. It is the site's only WebSite block,
// and `publisher` points at the company block in the root layout
// (OrganizationSchema). The company block that used to sit here moved there.
//
// One change from their code: the search urlTemplate. Theirs was WordPress's
// `/?s=`, which on this site just shows the homepage; the site's search
// results page is /products?q=.
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Inkarp Instruments Pvt. Ltd.",
  alternateName: "Inkarp Instruments",
  publisher: {
    "@id": ORGANIZATION_ID,
  },
  inLanguage: "en",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/products?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

// "<" escaped so text in the data can never close the script tag early.
const json = JSON.stringify(website).replace(/</g, "\\u003c");

export default function OrganizationJsonLd() {
  return <script dangerouslySetInnerHTML={{ __html: json }} type="application/ld+json" />;
}
