import { ORGANIZATION_ID } from "@/components/common/OrganizationSchema";
import { branches, parseBranchPhones, phoneHref } from "@/data/branches";
import { contactDirectory } from "@/data/contactDirectory";
import { CONTACT_FAQS } from "@/data/contactFaqs";
import { pageSeo, SITE_URL } from "@/data/pageSeo";

const DIRECTORY_CONTACT_TYPES = {
  sales: "sales",
  service: "technical support",
  import: "import and logistics",
  accounts: "billing support",
  hr: "human resources",
};

function toTel(number) {
  const digits = phoneHref(number);
  return digits.startsWith("+") ? digits : `+91${digits}`;
}

function postalCode(address) {
  const match = address.match(/\b(\d{3})\s?(\d{3})\b/);
  return match ? `${match[1]}${match[2]}` : undefined;
}

// Branch coords are city-level (they place the map pins), not the office's
// own location, so no `geo` here — it would point Google at the wrong spot.
// The full address goes in streetAddress: some branches sit in a
// neighbouring city (Delhi's office is in Ghaziabad), so the branch name
// isn't a safe addressLocality.
function branchSchema(branch) {
  const emails = branch.email.split(",").map((email) => email.trim());

  return {
    "@type": "LocalBusiness",
    name: `Inkarp Instruments – ${branch.name}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address,
      postalCode: postalCode(branch.address),
      addressCountry: "IN",
    },
    contactPoint: parseBranchPhones(branch.phone).flatMap(({ label, numbers }, index) =>
      numbers.map((number) => ({
        "@type": "ContactPoint",
        contactType: /service/i.test(label) ? "technical support" : "sales",
        telephone: toTel(number),
        email: emails[index],
        areaServed: "IN",
      }))
    ),
  };
}

// The company itself (name, logo, address, main phone, socials) is described
// once, in the root layout's OrganizationSchema. This page doesn't repeat it:
// `mainEntity` points at that block by its @id and only adds what is on this
// page, the department phone numbers and the branch offices.
function buildContactJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${SITE_URL}/contact-us`,
    name: pageSeo["/contact-us"].title,
    mainEntity: {
      "@id": ORGANIZATION_ID,
      contactPoint: contactDirectory.map((entry) => ({
        "@type": "ContactPoint",
        contactType: DIRECTORY_CONTACT_TYPES[entry.id],
        telephone: toTel(entry.phone),
        email: entry.email,
      })),
      department: branches.map(branchSchema),
    },
  };
}

// Google only shows FAQ rich results for a few authoritative government and
// health sites, so this won't add search dropdowns; it still describes the
// page's Q&A to search engines and AI answer tools.
function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CONTACT_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export default function ContactJsonLd() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildContactJsonLd()) }}
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd()) }}
        type="application/ld+json"
      />
    </>
  );
}
