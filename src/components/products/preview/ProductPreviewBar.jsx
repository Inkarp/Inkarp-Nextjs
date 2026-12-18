import Link from "next/link";
import { PREVIEW_SLUG } from "./previewProduct";

// The Hei-VAP Core previews for the team to choose from (three ways to make
// the page more alive, and the Core style restyle), and the live page as it is.
const OPTIONS = [
  { key: "a", label: "A · Watch it run", href: "/products-preview/watch-it-run" },
  { key: "b", label: "B · Check your method", href: "/products-preview/check-your-method" },
  { key: "c", label: "C · Recovery race", href: "/products-preview/recovery-race" },
  { key: "core", label: "Core style", href: "/products-preview/core-style" },
  { key: "live", label: "Live page now", href: `/products/${PREVIEW_SLUG}` },
];

// Preview pages only. `options` replaces the Hei-VAP Core set (another
// product's preview links its own).
export default function ProductPreviewBar({ current, note, options = OPTIONS }) {
  return (
    <div className="border-b border-dashed border-red/40 bg-red/[0.04]">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-red">Preview · product page</span>
        <nav aria-label="Product page previews" className="flex flex-wrap gap-1.5">
          {options.map((option) => (
            <Link
              aria-current={option.key === current ? "page" : undefined}
              className={`rounded-full border px-3 py-1 text-[12.5px] font-medium transition ${
                option.key === current ? "border-ink bg-ink text-white" : "border-line-light bg-white text-ink hover:border-ink/40"
              }`}
              href={option.href}
              key={option.key}
            >
              {option.label}
            </Link>
          ))}
        </nav>
        {note ? <p className="w-full text-[12.5px] text-ink-soft">{note}</p> : null}
      </div>
    </div>
  );
}
