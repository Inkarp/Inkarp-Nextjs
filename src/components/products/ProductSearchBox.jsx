"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiSearch, FiX } from "react-icons/fi";
import PrincipalLogo from "@/components/products/PrincipalLogo";
import SearchCategories from "@/components/products/SearchCategories";
import SearchMatchNote from "@/components/products/SearchMatchNote";
import SearchNoResultsForm from "@/components/products/SearchNoResultsForm";
import { productSearchHref } from "@/lib/productListHref";
import { closedSearch, openedResult, submittedSearch, typedSearch } from "@/lib/searchLog";
import { useLiveSearch } from "@/lib/useLiveSearch";

const LINK_CLASS =
  "inline-flex shrink-0 items-center gap-1.5 border border-rose-200 px-3 py-2 text-sm font-semibold text-red outline-none transition hover:bg-rose-100 hover:text-rose-700 focus-visible:ring-2 focus-visible:ring-red/40";
const RESULTS_GRID = "grid gap-2 sm:gap-3 md:grid-cols-2 xl:grid-cols-3";

const asSearch = (query) => ({ query, source: "Header search" });

function ProductResultLink({ product, onOpen }) {
  return (
    <Link
      className="group block border border-zinc-200 bg-white p-3 sm:p-4 shadow-[0_16px_36px_rgba(15,23,42,0.08)] outline-none transition duration-200 hover:-translate-y-0.5 hover:border-red/40 hover:shadow-[0_20px_44px_rgba(15,23,42,0.12)] focus-visible:ring-2 focus-visible:ring-red/40"
      href={product.href}
      onClick={onOpen}
      prefetch={false}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="line-clamp-2 text-sm font-semibold leading-5 text-ink group-hover:text-red">
            {product.name}
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-ink-soft">
            <PrincipalLogo
              className="h-4 w-16"
              principalName={product.principalName}
              principalSlug={product.principalSlug}
            />
            <span>- {product.countryOfOrigin}</span>
          </div>
        </div>
        <FiArrowUpRight className="mt-0.5 shrink-0 text-lg text-red opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
      </div>
      <p className="mt-3 hidden bg-red/10 px-2.5 py-1 text-xs font-semibold text-red sm:inline-flex">
        {product.industry}
      </p>
    </Link>
  );
}

// A blog post in the header search, styled like the product cards beside it.
function BlogResultLink({ post, onOpen }) {
  return (
    <Link
      className="group block border border-zinc-200 bg-white p-4 shadow-[0_16px_36px_rgba(15,23,42,0.08)] outline-none transition duration-200 hover:-translate-y-0.5 hover:border-red/40 hover:shadow-[0_20px_44px_rgba(15,23,42,0.12)] focus-visible:ring-2 focus-visible:ring-red/40"
      href={post.href}
      onClick={onOpen}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="line-clamp-2 text-sm font-semibold leading-5 text-ink group-hover:text-red">
          {post.title}
        </p>
        <FiArrowUpRight className="mt-0.5 shrink-0 text-lg text-red opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
      </div>
      {post.excerpt ? (
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-ink-soft">{post.excerpt}</p>
      ) : null}
      <p className="mt-3 inline-flex bg-parchment-alt px-2.5 py-1 text-xs font-semibold text-ink-soft">
        Blog{post.principal ? ` · ${post.principal}` : ""}
      </p>
    </Link>
  );
}

/** The header's search: products and blogs while the visitor types. */
export default function ProductSearchBox({ onClose }) {
  const [query, setQuery] = useState("");
  // The words to search for without spelling help, once the visitor asks for that.
  const [exactQuery, setExactQuery] = useState("");
  const inputRef = useRef(null);
  const typed = query.trim();
  const exact = Boolean(typed) && typed === exactQuery;
  const { data, searching, failed, retry } = useLiveSearch(query, `limit=12&blogs=1${exact ? "&exact=1" : ""}`);
  const showSearchButton = typed.length >= 2;

  useEffect(() => closedSearch, []);

  const handleChange = (text) => {
    setQuery(text);
    typedSearch(asSearch(text));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submittedSearch(asSearch(query));
    if (failed) retry();
    // On a phone the keyboard covers the results.
    if (window.matchMedia("(pointer: coarse)").matches) inputRef.current.blur();
  };

  const open = (result) => {
    openedResult(asSearch(data.query), result);
    onClose();
  };

  const seeAll = () => {
    submittedSearch(asSearch(data.query));
    onClose();
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} role="search">
        <div className="overflow-hidden border border-zinc-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.12)] transition focus-within:border-red/35 focus-within:shadow-[0_28px_80px_rgba(190,0,16,0.16)]">
          <div className="h-1 bg-[linear-gradient(90deg,#be0010,#d71920,#161616)]" />
          <div className="flex items-center gap-2 p-2 sm:gap-3 sm:p-4">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="inline-flex size-11 shrink-0 items-center justify-center bg-[#161616] text-xl text-white shadow-sm sm:size-12">
                <FiSearch aria-hidden="true" />
              </span>
              <input
                aria-label="Search products and blogs"
                autoComplete="off"
                autoFocus
                className="h-11 w-full min-w-0 bg-transparent text-lg font-semibold text-ink caret-red outline-none placeholder:text-ink-soft/55 sm:h-14 sm:text-2xl"
                enterKeyHint="search"
                name="q"
                onChange={(event) => handleChange(event.target.value)}
                placeholder="Type your search keywords here"
                ref={inputRef}
                type="text"
                value={query}
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              {query ? (
                <button
                  aria-label="Clear search"
                  className="inline-flex size-11 shrink-0 items-center justify-center border border-line-light bg-parchment-alt text-xl text-ink-soft transition hover:border-red/40 hover:text-red focus:outline-none focus:ring-2 focus:ring-red/20 sm:size-12"
                  onClick={() => {
                    handleChange("");
                    inputRef.current.focus();
                  }}
                  type="button"
                >
                  <FiX aria-hidden="true" />
                </button>
              ) : null}

              {/* Phones search from their keyboard, and the results are there already. */}
              <button
                aria-label="Search"
                className={`hidden shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap bg-red text-sm font-bold text-white transition-all duration-300 ease-out hover:bg-[#9f000d] sm:inline-flex disabled:cursor-not-allowed disabled:opacity-40 ${
                  showSearchButton
                    ? "h-12 max-w-[136px] px-5 opacity-100"
                    : "h-12 max-w-0 px-0 opacity-0"
                }`}
                disabled={!showSearchButton}
                type="submit"
              >
                Search
                <FiArrowUpRight aria-hidden="true" className="text-base" />
              </button>
            </div>
          </div>
        </div>
      </form>

      {data || searching || failed ? (
        <div
          className="mt-3 border border-zinc-200 bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)] sm:mt-6 sm:p-5"
          // Scrolling the results on a phone lets go of the box: the keyboard closes.
          onTouchMove={() => inputRef.current.blur()}
        >
          {failed ? (
            <p className="flex flex-wrap items-center gap-3 text-sm text-ink-soft">
              Search is unavailable right now. Please try again in a moment.
              <button className={LINK_CLASS} onClick={retry} type="button">
                Try again
              </button>
            </p>
          ) : !data ? (
            <p className="text-sm text-ink-soft">Searching the catalogue…</p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p aria-live="polite" className="min-w-0 text-sm font-medium leading-6 text-ink-soft [overflow-wrap:anywhere]">
                  {data.total ? (
                    <SearchMatchNote
                      closest={data.closest}
                      correctedTo={data.correctedTo}
                      onExact={() => setExactQuery(data.query)}
                      query={data.query}
                    />
                  ) : (
                    <>
                      No products match <strong className="font-semibold text-ink">{data.query}</strong>
                    </>
                  )}
                </p>
                {data.total ? (
                  <Link className={LINK_CLASS} href={productSearchHref(data.query, { exact })} onClick={seeAll} prefetch={false}>
                    {data.total === 1 ? "See it in the product list" : `See all ${data.total} products`}
                    <FiArrowUpRight aria-hidden="true" />
                  </Link>
                ) : null}
              </div>

              {data.results.length ? (
                <div className={`mt-3 sm:mt-5 ${RESULTS_GRID}`}>
                  {data.results.map((product) => (
                    <ProductResultLink
                      key={`${product.principalSlug}-${product.slug}`}
                      onOpen={() => open(product)}
                      product={product}
                    />
                  ))}
                </div>
              ) : null}

              {/* Blogs follow the products. When no product matches, they still come
                  before the "no product match" form, so they aren't pushed below it. */}
              {data.blogs.length ? (
                <div className="mt-6 border-t border-line-light pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="min-w-0 text-sm font-medium text-ink-soft [overflow-wrap:anywhere]">
                      Related blogs for <strong className="font-semibold text-ink">{data.blogQuery}</strong>
                    </p>
                    {data.blogTotal > data.blogs.length ? (
                      <Link className={LINK_CLASS} href={`/blogs?q=${encodeURIComponent(data.blogQuery)}`} onClick={seeAll}>
                        See all {data.blogTotal} blogs
                        <FiArrowUpRight aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>
                  <div className={`mt-4 ${RESULTS_GRID}`}>
                    {data.blogs.map((post) => (
                      <BlogResultLink key={post.slug} onOpen={() => open({ name: post.title, href: post.href })} post={post} />
                    ))}
                  </div>
                </div>
              ) : null}

              {!data.total ? (
                <>
                  <SearchCategories className="mt-6" onOpen={onClose} />
                  <SearchNoResultsForm
                    className="mt-6"
                    key={data.query}
                    query={data.query}
                    source="Global fullscreen no-result search"
                  />
                </>
              ) : null}
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
