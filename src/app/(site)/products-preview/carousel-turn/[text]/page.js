import { notFound } from "next/navigation";
import { previewMetadata } from "@/components/products/preview/previewProduct";
import TurnPreviewPage, { TURN_DESIGNS } from "@/components/products/preview/turn/TurnPreviewPage";

// The param is named text, as an earlier preview at this path named it.
// Preview D (board, a demo) of the Carousel 12 Plus key figures in 360° (A,
// the ring, is /products-preview/carousel-turn). Any other name is a real 404.
const DESIGNS = ["board"];

export const dynamicParams = false;

export function generateStaticParams() {
  return DESIGNS.map((text) => ({ text }));
}

export async function generateMetadata({ params }) {
  const { text: design } = await params;
  const label = TURN_DESIGNS[design]?.label ?? "";
  return previewMetadata(`Carousel 12 Plus · Key figures in 360° · ${label.split(" · ")[0]}`);
}

export default async function CarouselTurnDesignPreview({ params }) {
  const { text: design } = await params;
  if (!DESIGNS.includes(design)) notFound();
  return <TurnPreviewPage design={design} />;
}
