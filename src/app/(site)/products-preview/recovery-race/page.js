import UniversalProductPage from "@/components/products/UniversalProductPage";
import PreviewHero from "@/components/products/preview/PreviewHero";
import ProductPreviewBar from "@/components/products/preview/ProductPreviewBar";
import { HeroFillTiles, RaceSection } from "@/components/products/preview/RecoveryRace";
import { bodyProduct, previewMetadata, previewProduct } from "@/components/products/preview/previewProduct";
import { getProductCatalogue } from "@/data/productCatalogues";
import { getWorkflowDiagramKind } from "@/data/products/heroDrawings";

// Preview C for one product page (Hei-VAP Core): the key figures in tiles
// that fill like a flask, and the solvent calculator as a recovery race on
// the page's own evaporation rates. Not linked anywhere, kept out of search
// and the sitemap.
export const metadata = previewMetadata("C");

export default function RecoveryRacePreview() {
  const { product, workflow, performance, stats } = previewProduct();
  return (
    <main className="bg-white text-ink" data-scroll-skip>
      <ProductPreviewBar
        current="c"
        note="The hero's figures fill like a flask, and the solvent calculator becomes a race: four cylinders fill at the page's own evaporation rates while a stopwatch runs an hour, then you run your own batch. Everything below the race is the live page as it is."
      />
      <PreviewHero accent={<HeroFillTiles stats={stats} />} product={product} />
      <RaceSection performance={performance} />
      <div id="product-details">
        <UniversalProductPage
          hasCatalogue={Boolean(getProductCatalogue(product))}
          product={bodyProduct(product, "calculator")}
          workflowDiagram={getWorkflowDiagramKind(product)}
          workflowSection={workflow}
        />
      </div>
    </main>
  );
}
