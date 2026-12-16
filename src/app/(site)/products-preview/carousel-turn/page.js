import { previewMetadata } from "@/components/products/preview/previewProduct";
import TurnPreviewPage from "@/components/products/preview/turn/TurnPreviewPage";

// Preview A (ring, as live) of the Carousel 12 Plus key figures in 360°; D
// (the demo) is /products-preview/carousel-turn/board. See TurnPreviewPage.
export const metadata = previewMetadata("Carousel 12 Plus · Key figures in 360° · A");

export default function CarouselTurnPreview() {
  return <TurnPreviewPage design="ring" />;
}
