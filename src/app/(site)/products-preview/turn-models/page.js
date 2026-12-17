import Link from "next/link";
import { previewMetadata } from "@/components/products/preview/previewProduct";
import TurnModelSheet from "@/components/products/turn/TurnModelSheet";
import { TURN_MODELS } from "@/components/products/turn/turnModels";
import { getProductBySlug } from "@/data/products/principals";

// Internal check sheet: every drawn turntable model beside its product photo
// (front, side, back). Not linked anywhere, kept out of search and the sitemap.
// ?brand=<principal slug> shows one principal's models only.
export const metadata = previewMetadata("Drawn 3D models · check sheet");

export default async function TurnModelsSheet({ searchParams }) {
  const { brand } = (await searchParams) ?? {};
  const all = Object.keys(TURN_MODELS).map((slug) => {
    const product = getProductBySlug(slug);
    return { slug, brand: product?.principalSlug ?? "", name: product?.name ?? slug, image: product?.image || null };
  });
  const brands = [...new Set(all.map((item) => item.brand))];
  const items = brand ? all.filter((item) => item.brand === brand) : all;
  return (
    <main className="bg-white px-4 py-8 text-ink" data-scroll-skip>
      <h1 className="mb-2 text-lg font-semibold">Drawn 3D models · check sheet ({items.length})</h1>
      <nav className="mb-4 flex flex-wrap gap-x-3 gap-y-1 text-xs">
        <Link className={brand ? "underline" : "font-semibold"} href="/products-preview/turn-models">
          All ({all.length})
        </Link>
        {brands.map((slug) => (
          <Link className={slug === brand ? "font-semibold" : "underline"} href={`/products-preview/turn-models?brand=${slug}`} key={slug}>
            {slug} ({all.filter((item) => item.brand === slug).length})
          </Link>
        ))}
      </nav>
      <TurnModelSheet items={items} />
    </main>
  );
}
