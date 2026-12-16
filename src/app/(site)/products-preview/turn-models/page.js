import { previewMetadata } from "@/components/products/preview/previewProduct";
import TurnModelSheet from "@/components/products/turn/TurnModelSheet";
import { TURN_MODELS } from "@/components/products/turn/turnModels";
import { getProductBySlug } from "@/data/products/principals";

// Internal check sheet: every drawn turntable model beside its product photo
// (front, side, back). Not linked anywhere, kept out of search and the sitemap.
export const metadata = previewMetadata("Drawn 3D models · check sheet");

export default function TurnModelsSheet() {
  const items = Object.keys(TURN_MODELS).map((slug) => {
    const product = getProductBySlug(slug);
    return { slug, name: product?.name ?? slug, image: product?.image || null };
  });
  return (
    <main className="bg-white px-4 py-8 text-ink" data-scroll-skip>
      <h1 className="mb-4 text-lg font-semibold">Drawn 3D models · check sheet ({items.length})</h1>
      <TurnModelSheet items={items} />
    </main>
  );
}
