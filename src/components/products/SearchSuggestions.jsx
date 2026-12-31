"use client";

import Link from "next/link";
import { useEffect, useEffectEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import PrincipalLogo from "@/components/products/PrincipalLogo";
import SearchMatchNote from "@/components/products/SearchMatchNote";
import { openedResult } from "@/lib/searchLog";
import { useLiveSearch } from "@/lib/useLiveSearch";

/**
 * The first products for what is being typed on the products page, within the
 * chosen filters. `search`: { query, brands, industries, applications, … }.
 * `onShow`: the list has appeared.
 */
export default function SearchSuggestions({ onSeeAll, onShow, search }) {
  const { brands, industries, applications } = search;
  const params = new URLSearchParams([
    ["limit", "6"],
    ...brands.map((value) => ["brand", value]),
    ...industries.map((value) => ["industry", value]),
    ...applications.map((value) => ["application", value]),
  ]);
  const { data } = useLiveSearch(search.query, params.toString());
  const shown = Boolean(data);
  const announce = useEffectEvent(onShow);
  useEffect(() => {
    if (shown) announce();
  }, [shown]);

  if (!data) return null;
  const hasFilters = brands.length + industries.length + applications.length > 0;

  return (
    <div
      className="absolute inset-x-0 top-full z-30 mt-2 max-h-[36svh] overflow-y-auto overscroll-contain border border-line-light bg-white shadow-xl shadow-zinc-900/10 sm:max-h-[60svh]"
      data-search-suggestions
    >
      <p aria-live="polite" className="px-4 pb-2 pt-3 text-sm text-ink-soft [overflow-wrap:anywhere]">
        {data.total ? (
          <SearchMatchNote closest={data.closest} correctedTo={data.correctedTo} query={data.query} />
        ) : (
          <>
            No products match <strong className="font-semibold text-ink">{data.query}</strong>
            {hasFilters ? " with the filters you chose" : ""}
          </>
        )}
      </p>
      {data.results.length ? (
        <ul>
          {data.results.map((product) => (
            <li key={`${product.principalSlug}-${product.slug}`}>
              <Link
                className="flex items-center justify-between gap-4 px-4 py-2.5 outline-none transition hover:bg-parchment-alt focus-visible:bg-parchment-alt"
                href={product.href}
                onClick={() => openedResult({ ...search, query: data.query }, product)}
                prefetch={false}
              >
                <span className="min-w-0 text-sm font-semibold leading-5 text-ink">{product.name}</span>
                <PrincipalLogo
                  className="h-4 w-16 shrink-0"
                  principalName={product.principalName}
                  principalSlug={product.principalSlug}
                />
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <button
        className="sticky bottom-0 flex w-full items-center justify-center gap-1.5 border-t border-line-light bg-white px-4 py-3 text-sm font-semibold text-red outline-none transition hover:bg-rose-50 focus-visible:bg-rose-50"
        onClick={onSeeAll}
        type="button"
      >
        {data.total > 1 ? `See all ${data.total} products` : data.total ? "See it in the list" : "Browse our ranges or ask our team"}
        <FiArrowUpRight aria-hidden="true" />
      </button>
    </div>
  );
}
