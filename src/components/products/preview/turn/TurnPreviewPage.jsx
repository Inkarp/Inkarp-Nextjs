import { notFound } from "next/navigation";
import UniversalProductPage from "@/components/products/UniversalProductPage";
import PreviewHero from "@/components/products/preview/PreviewHero";
import ProductPreviewBar from "@/components/products/preview/ProductPreviewBar";
import TurnStats from "@/components/products/turn/TurnStats";
import { getProductCatalogue } from "@/data/productCatalogues";
import { productWorkflows } from "@/data/productWorkflows";
import { getProductBySlug } from "@/data/products/principals";
import { getWorkflowDiagramKind } from "@/data/products/heroDrawings";

// Previews for a Radleys page (Carousel 12 Plus Parallel Reaction Station):
// the hero is the live hero, photo and all. The key figures bar under it is
// a 360° stage: a drawn 3D model of the product turns a full circle from the
// front as you scroll, and the page's own figures move with it. A (ring) is
// what the live Heidolph and Radleys pages with a model now show; D (board)
// is kept as a demo. The rest of the page is the live page. Not linked
// anywhere, kept out of search and the sitemap.
export const TURN_SLUG = "carousel-12-plus-parallel-reaction-station";

export const TURN_DESIGNS = {
  ring: {
    label: "A · Ring (live)",
    href: "/products-preview/carousel-turn",
    note: "This is what the live page shows: the first four key figures ride round the model on a turntable ring. The card that comes round to the front grows, turns red and counts up; the ones behind fade and pass behind the model.",
    allStats: false,
  },
  board: {
    label: "D · Callout board (demo)",
    href: "/products-preview/carousel-turn/board",
    note: "Demo only: all eight cards stay in view, four either side. Numbered marks ride the ring round the model, and as each comes to the front its card lights up and counts up.",
    allStats: true,
  },
};

export default function TurnPreviewPage({ design }) {
  const product = getProductBySlug(TURN_SLUG);
  const current = TURN_DESIGNS[design];
  if (!product || !current) notFound();
  const lf = product.longForm ?? {};
  const stats = lf.stats ?? product.stats ?? [];
  const options = [
    ...Object.entries(TURN_DESIGNS).map(([key, option]) => ({ key, label: option.label, href: option.href })),
    { key: "live", label: "Live page now", href: `/products/${TURN_SLUG}` },
  ];

  const overrides = {
    stats: (
      <TurnStats
        design={design}
        intro={lf.statsIntro}
        key="stats"
        model={product.slug}
        note={lf.statsNote}
        stats={current.allStats || lf.showAllStats ? stats : stats.slice(0, 4)}
        title={lf.statsTitle}
      />
    ),
  };

  return (
    <main className="bg-white text-ink" data-scroll-skip>
      <ProductPreviewBar
        current={design}
        note={`The hero and its photo are the live hero, unchanged; the key figures bar under it becomes a 360° stage with a drawn 3D model of the Carousel 12 Plus. ${current.note}`}
        options={options}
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
