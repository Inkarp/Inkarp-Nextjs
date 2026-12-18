import { notFound } from "next/navigation";
import UniversalProductPage from "@/components/products/UniversalProductPage";
import PreviewHero from "@/components/products/preview/PreviewHero";
import { HeroReadouts } from "@/components/products/preview/WatchItRun";
import { PREVIEW_SLUG, previewMetadata, previewProduct } from "@/components/products/preview/previewProduct";
import { getProductCatalogue } from "@/data/productCatalogues";
import { getProductBySlug } from "@/data/products/principals";
import { getWorkflowDiagramKind } from "@/data/products/heroDrawings";

// The Hei-VAP Core page with the changes asked for after the manager's
// review, built first here and now live on the product page itself
// (data/products/reviewedLayout.js), which this page follows:
// - the key figures as light grey cards in the hero, in place of the 3D
//   model stage;
// - Product information as on the live page (the tabs, with the turntable
//   video beside the Technical Specs table);
// - the workflow with shorter steps, about two to a screen;
// - the FAQ with its heading on the left and the questions on the right.
// No preview bar. Not linked anywhere, kept out of search and the sitemap.
export const metadata = previewMetadata("Core style");

export default function CoreStylePreview() {
  if (!getProductBySlug(PREVIEW_SLUG)) notFound();
  const { product, workflow, stats } = previewProduct();

  return (
    <main className="bg-white text-ink" data-scroll-skip>
      <PreviewHero accent={<HeroReadouts stats={stats} tone="light" />} product={product} />
      <div id="product-details">
        <UniversalProductPage
          hasCatalogue={Boolean(getProductCatalogue(product))}
          product={product}
          reviewedLayout
          workflowDiagram={getWorkflowDiagramKind(product)}
          workflowSection={workflow}
        />
      </div>
    </main>
  );
}
