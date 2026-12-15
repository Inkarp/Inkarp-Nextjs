import UniversalProductPage from "@/components/products/UniversalProductPage";
import PreviewHero from "@/components/products/preview/PreviewHero";
import ProductPreviewBar from "@/components/products/preview/ProductPreviewBar";
import { HeroReadouts } from "@/components/products/preview/WatchItRun";
import { bodyProduct, previewMetadata, previewProduct } from "@/components/products/preview/previewProduct";
import { getProductCatalogue } from "@/data/productCatalogues";
import { getWorkflowDiagramKind } from "@/data/products/heroDrawings";

// Preview A for one product page (Hei-VAP Core): the key figures as the
// instrument's readouts in the hero, and the workflow as a stage you scroll
// through. The stage was chosen and is now on every product page
// (sections/WorkflowStage.jsx), so here it comes from the page itself. Not
// linked anywhere, kept out of search and the sitemap.
export const metadata = previewMetadata("A");

export default function WatchItRunPreview() {
  const { product, workflow, stats } = previewProduct();
  const diagram = getWorkflowDiagramKind(product);
  return (
    <main className="bg-white text-ink" data-scroll-skip>
      <ProductPreviewBar
        current="a"
        note="The hero's figures become the instrument's own readouts. The workflow stage from this preview is now live on every product page."
      />
      <PreviewHero accent={<HeroReadouts stats={stats} />} product={product} />
      <div id="product-details">
        <UniversalProductPage hasCatalogue={Boolean(getProductCatalogue(product))} product={bodyProduct(product)} workflowDiagram={diagram} workflowSection={workflow} />
      </div>
    </main>
  );
}
