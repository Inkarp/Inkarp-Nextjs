import Link from "next/link";
import { productSearchHref } from "@/lib/productListHref";

// Shown when a search finds nothing, so it is never a dead end. Every name here
// is also the search it opens, so it has to find products.
const CATEGORIES = [
  "Rotary evaporators",
  "Centrifuges",
  "Balances",
  "Microscopes",
  "Spectrometers",
  "HPLC",
  "Shakers",
  "Ovens",
  "Freeze dryers",
  "Water purification",
  "Viscometers",
  "Homogenizers",
];

export default function SearchCategories({ className = "", onOpen }) {
  return (
    <div className={className}>
      <p className="text-sm font-medium text-ink-soft">Browse our main ranges</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <li key={category}>
            <Link
              className="inline-flex border border-line-light bg-white px-3 py-2 text-sm font-medium text-ink outline-none transition hover:border-red/40 hover:text-red focus-visible:ring-2 focus-visible:ring-red/40"
              href={productSearchHref(category)}
              onClick={onOpen}
              prefetch={false}
            >
              {category}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
