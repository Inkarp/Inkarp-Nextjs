import { buildFaqPageJsonLd } from "@/lib/faqJsonLd";
import { jsonLdHtml } from "@/lib/jsonLd";

// FAQPage schema for one page (see src/lib/faqJsonLd.js). Renders nothing
// when the page has no valid FAQs.
export default function FaqJsonLd({ path, faqs }) {
  const data = buildFaqPageJsonLd(path, faqs);
  if (!data) return null;
  return <script dangerouslySetInnerHTML={{ __html: jsonLdHtml(data) }} type="application/ld+json" />;
}
