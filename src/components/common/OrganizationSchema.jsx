import { SITE_URL } from "@/data/pageSeo";
import { siteConfig } from "@/data/siteConfig";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

// The company schema, step 1 of the SEO team's schema plan (22 Dec 2026): the
// SEO team's code, word for word, rendered once in the root layout so every
// page carries it. This is the site's only full company block. Anything else
// that describes the company (the Contact Us page, the homepage's WebSite
// block) points at ORGANIZATION_ID instead of repeating these details.
//
// `logo` is the header's own logo. `sameAs` is the footer's socials, so the two
// can't drift apart. No WhatsApp or other chat links belong here.
const { company, socials } = siteConfig;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Inkarp Instruments Pvt. Ltd.",
  alternateName: "Inkarp Instruments",
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#logo`,
    url: `${SITE_URL}${company.originalLogo}`,
  },
  description:
    "Laboratory equipment distributor and scientific instruments supplier in India offering installation, calibration, and after-sales service since 1985.",
  foundingDate: "1985",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Plot No - 5A/10-11, 3rd Floor, IDA Nacharam Road No. 1, Nacharam - Chilka Nagar Road",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500076",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+91-81255-80808",
      email: "info@inkarp.co.in",
      areaServed: "IN",
      availableLanguage: ["en"],
    },
  ],
  sameAs: [socials.linkedin, socials.youtube, socials.instagram, socials.facebook].filter(Boolean),
};

// "<" escaped so text in the data can never close the script tag early.
const json = JSON.stringify(organization).replace(/</g, "\\u003c");

export default function OrganizationSchema() {
  return <script dangerouslySetInnerHTML={{ __html: json }} type="application/ld+json" />;
}
