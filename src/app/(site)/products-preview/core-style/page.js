import { notFound } from "next/navigation";
import UniversalProductPage from "@/components/products/UniversalProductPage";
import PreviewHero from "@/components/products/preview/PreviewHero";
import ProductPreviewBar from "@/components/products/preview/ProductPreviewBar";
import CoreFAQ from "@/components/products/preview/core/CoreFAQ";
import CoreProductInfo from "@/components/products/preview/core/CoreProductInfo";
import { PREVIEW_SLUG, previewMetadata } from "@/components/products/preview/previewProduct";
import { getProductCatalogue } from "@/data/productCatalogues";
import { productWorkflows } from "@/data/productWorkflows";
import { getProductBySlug } from "@/data/products/principals";
import { getWorkflowDiagramKind } from "@/data/products/heroDrawings";

// Preview: the live Hei-VAP Core page as it is, hero untouched, with two
// sections in the /core-preview look: Product information (its Features and
// Technical Specs tabs among the rest) and the FAQ. Same tabs, same words,
// same order; nothing added. Not linked anywhere, kept out of search and the
// sitemap.
const OPTIONS = [
  { key: "core", label: "Hei-VAP Core · Core style", href: "/products-preview/core-style" },
  { key: "live", label: "Live page now", href: `/products/${PREVIEW_SLUG}` },
];

export const metadata = previewMetadata("Core style");

export default function CoreStylePreview() {
  const product = getProductBySlug(PREVIEW_SLUG);
  if (!product) notFound();

  const overrides = {
    "product-info": <CoreProductInfo key="product-info" product={product} />,
    faq: <CoreFAQ faqs={product.faqs} intro={product.faqIntro} key="faq" productName={product.name} title={product.faqTitle} />,
  };

  return (
    <main className="bg-white text-ink" data-scroll-skip>
      <ProductPreviewBar
        current="core"
        note="The live page with the hero untouched. Only Product information (with its Features and Technical Specs tabs) and the FAQ take the /core-preview look: one left edge, red monospace labels, tight headings, grey body text and hairline rows instead of cards. Same tabs, same words, same order."
        options={OPTIONS}
      />
      <PreviewHero product={product} />
      <div id="product-details">
        <UniversalProductPage
          hasCatalogue={Boolean(getProductCatalogue(product))}
          product={product}
          sectionOverrides={overrides}
          workflowDiagram={getWorkflowDiagramKind(product)}
          workflowSection={productWorkflows[product.slug]}
        />
      </div>
    </main>
  );
}
