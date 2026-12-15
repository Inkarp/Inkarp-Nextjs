import UniversalProductPage from "@/components/products/UniversalProductPage";
import { HeroDatasheet, MethodCheck } from "@/components/products/preview/CheckYourMethod";
import PreviewHero from "@/components/products/preview/PreviewHero";
import ProductPreviewBar from "@/components/products/preview/ProductPreviewBar";
import { bodyProduct, methodRanges, previewMetadata, previewProduct } from "@/components/products/preview/previewProduct";
import { getProductCatalogue } from "@/data/productCatalogues";
import { getWorkflowDiagramKind } from "@/data/products/heroDrawings";

// Preview B for one product page (Hei-VAP Core): the key figures as a
// datasheet in the hero, and the fit check as a method check on the
// instrument's own ranges. Not linked anywhere, kept out of search and the
// sitemap.
export const metadata = previewMetadata("B");

export default function CheckYourMethodPreview() {
  const { product, workflow, stats } = previewProduct();
  const ranges = methodRanges(product);
  const shortName = product.name.replace(/\s+Rotary Evaporator$/, "");
  return (
    <main className="bg-white text-ink" data-scroll-skip>
      <ProductPreviewBar
        current="b"
        note="The hero's figures print in as a datasheet, and the multiple-choice fit check becomes a method check: set your speed and bath temperature and see them on the instrument's real ranges, to scale. Everything below the check is the live page as it is."
      />
      <PreviewHero accent={<HeroDatasheet stats={stats} />} product={product} />
      <MethodCheck disclaimer={product.suitability?.disclaimer} productName={shortName} {...ranges} />
      <div id="product-details">
        <UniversalProductPage
          hasCatalogue={Boolean(getProductCatalogue(product))}
          product={bodyProduct(product, "suitability")}
          workflowDiagram={getWorkflowDiagramKind(product)}
          workflowSection={workflow}
        />
      </div>
    </main>
  );
}
