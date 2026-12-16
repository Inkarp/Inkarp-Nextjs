import { notFound } from "next/navigation";
import UniversalProductPage from "@/components/products/UniversalProductPage";
import PreviewHero from "@/components/products/preview/PreviewHero";
import ProductPreviewBar from "@/components/products/preview/ProductPreviewBar";
import CarouselDial from "@/components/products/preview/carousel/CarouselDial";
import { TemperaturePlanner, TubeSelector } from "@/components/products/preview/carousel/CarouselPlanners";
import ConfigComparison from "@/components/products/preview/carousel/ConfigComparison";
import IndustryCarousel from "@/components/products/preview/carousel/IndustryCarousel";
import { carouselRanges } from "@/components/products/preview/carousel/carouselRanges";
import { previewMetadata } from "@/components/products/preview/previewProduct";
import { getProductCatalogue } from "@/data/productCatalogues";
import { productWorkflows } from "@/data/productWorkflows";
import { getProductBySlug } from "@/data/products/principals";
import { getWorkflowDiagramKind } from "@/data/products/heroDrawings";

// Preview for a Radleys page (Carousel 12 Plus Parallel Reaction Station):
// the page's own sections, in their own places, with motion. The stats bar is
// a dial round the carousel seen from above; the two planners work on the
// page's own ranges; the industries turn on a ring; the comparison draws both
// configurations on one temperature line. No section is added. Not linked
// anywhere, kept out of search and the sitemap.
const SLUG = "carousel-12-plus-parallel-reaction-station";
const OPTIONS = [
  { key: "carousel", label: "Carousel 12 Plus · Turn the carousel", href: "/products-preview/carousel-12-plus" },
  { key: "live", label: "Live page now", href: `/products/${SLUG}` },
];

export const metadata = previewMetadata("Carousel 12 Plus");

export default function CarouselPreview() {
  const product = getProductBySlug(SLUG);
  if (!product) notFound();
  const ranges = carouselRanges(product);
  const lf = product.longForm ?? {};

  const overrides = {
    stats: <CarouselDial key="stats" intro={lf.statsIntro} positions={ranges.positions} stats={lf.stats ?? product.stats ?? []} />,
  };
  (product.planners ?? []).forEach((planner, index) => {
    const key = `planner-${planner.sectionId ?? index}`;
    if (/tube-volume/.test(planner.sectionId)) {
      overrides[key] = <TubeSelector key={key} planner={planner} productName={product.name} ranges={ranges} />;
    } else if (/temperature/.test(planner.sectionId)) {
      overrides[key] = <TemperaturePlanner key={key} planner={planner} productName={product.name} ranges={ranges} />;
    }
  });
  if (product.applicationsExplorer) overrides["applications-explorer"] = <IndustryCarousel key="applications-explorer" data={product.applicationsExplorer} />;
  if (product.comparison) overrides["method-comparison"] = <ConfigComparison key="method-comparison" data={product.comparison} ranges={ranges} />;

  return (
    <main className="bg-white text-ink" data-scroll-skip>
      <ProductPreviewBar
        current="carousel"
        note="The same sections in the same order, nothing added: the stats bar turns into a dial round the carousel seen from above, the two planners work as live tools on the page's own ranges, the industries turn on a ring, and the comparison draws both configurations on one temperature line as you scroll."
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
