"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import RecTag from "./RecTag";

// The dot on each region button.
const REGION_COLORS = {
  Europe: "#2563a8",
  "North America": "#be0010",
  Asia: "#0f8a6a",
};

const ALL = { type: "all", value: "" };

// "50+ products" style: ten or more round down to the nearest ten, so the
// tile doesn't go stale every time one product is added or removed.
function productsLabel(count) {
  if (count === null) return "Visit website";
  if (count >= 10) return `${Math.floor(count / 10) * 10}+ products`;
  return `${count} product${count === 1 ? "" : "s"}`;
}

function matches(principal, filter) {
  if (filter.type === "region") return principal.countries.some((country) => country.region === filter.value);
  if (filter.type === "country") return principal.countries.some((country) => country.name === filter.value);
  return true;
}

function Tile({ principal, dimmed }) {
  const products = productsLabel(principal.count);
  const label = principal.external
    ? `${principal.name} (opens their website in a new tab)`
    : `${principal.name}, ${products}`;

  // Below 1280px: wrapping rows of fixed-height cards. From 1280px the cards
  // are cells of the one-screen grid, so they take its height and width.
  const className = `group relative flex h-[104px] w-[calc((100%_-_0.5rem)/2)] flex-col overflow-hidden rounded-2xl border bg-white px-3 pb-2.5 pt-3 transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red sm:h-[120px] sm:w-[calc((100%_-_1rem)/3)] md:w-[calc((100%_-_1.5rem)/4)] lg:w-[calc((100%_-_3.5rem)/8)] xl:h-auto xl:w-auto xl:min-h-0 xl:px-2.5 xl:pb-2 xl:pt-2.5 ${
    dimmed
      ? "border-black/[0.05] opacity-30 grayscale"
      : "border-black/[0.05] shadow-[0_1px_2px_rgba(15,23,42,0.05),0_6px_16px_rgba(15,23,42,0.06)] hover:-translate-y-1 hover:border-red/25 hover:shadow-[0_16px_32px_rgba(15,23,42,0.12)]"
  }`;

  // Top row: products on the left, an arrow on the right on hover. The logo
  // gets the rest of the card.
  const content = (
    <>
      <span aria-hidden="true" className="flex items-center justify-between gap-2 text-[11px] leading-none xl:text-[10px]">
        <span className="font-semibold tabular-nums text-ink">{products}</span>
        <FiArrowUpRight className="-my-0.5 size-3.5 shrink-0 text-red opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      </span>
      <span className="relative mx-auto mt-2 min-h-0 w-[88%] flex-1 xl:mt-1.5 xl:w-full">
        {principal.logo ? (
          <Image
            alt=""
            className="object-contain transition duration-300 group-hover:scale-[1.05]"
            fill
            sizes="(min-width: 1280px) 110px, (min-width: 640px) 150px, 40vw"
            src={principal.logo}
          />
        ) : (
          <span className="grid h-full place-items-center text-center text-xs font-semibold text-ink">{principal.name}</span>
        )}
      </span>
    </>
  );

  if (principal.external) {
    return (
      <a aria-label={label} className={className} href={principal.href} rel="noopener noreferrer" target="_blank">
        {content}
      </a>
    );
  }
  return (
    <Link aria-label={label} className={className} href={principal.href}>
      {content}
    </Link>
  );
}

function Chip({ active, color, count, label, onClick }) {
  return (
    <button
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red ${
        active ? "border-ink bg-ink text-white" : "border-black/10 bg-white text-ink-soft hover:border-black/25 hover:text-ink"
      }`}
      onClick={onClick}
      type="button"
    >
      {color ? <span aria-hidden="true" className="size-2 rounded-full" style={{ background: color }} /> : null}
      {label}
      <span className={`tabular-nums ${active ? "text-white/70" : "text-ink-soft/70"}`}>{count}</span>
    </button>
  );
}

// Columns from 1280px (matches xl:grid-cols-11): 44 principals = 4 full rows.
const WIDE_COLUMNS = 11;

/**
 * The tiles and the filters. Filtering fades the other tiles instead of
 * removing them, so the table keeps its shape and nothing jumps. Below
 * 1280px rows wrap and centre, so a short last row sits in the middle; from
 * 1280px it is a grid of 11 columns whose rows share the screen height left
 * under the heading (cards stop at 150px tall; spare height goes above and
 * below), and the heading sits beside the filters. (The heading is built here,
 * not passed in from the server component: an element passed that way makes
 * React's dev build warn about list keys.)
 */
export default function PrincipalsTableGrid({ principals = [], regions = [], countries = [] }) {
  const [filter, setFilter] = useState(ALL);
  const shown = principals.filter((principal) => matches(principal, filter)).length;
  const wideRows = Math.max(1, Math.ceil(principals.length / WIDE_COLUMNS));

  return (
    <div className="mx-auto flex w-full max-w-[1240px] flex-col xl:min-h-0 xl:flex-1 xl:justify-center">
      <div className="mb-5 flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between xl:gap-8">
        <div className="min-w-0">
          <RecTag>Our Principals</RecTag>
          <h2 className="text-balance text-[26px] font-semibold tracking-tight text-ink sm:text-4xl">
            A global network of scientific leaders
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft sm:text-base xl:mt-2 xl:max-w-none">
            {`We represent ${principals.length} principals across ${countries.length} countries. Pick a region or a country to see who we bring to Indian labs.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 xl:max-w-[440px] xl:shrink-0 xl:justify-end">
          <div aria-label="Highlight by region" className="flex flex-wrap gap-2 xl:justify-end" role="group">
            <Chip active={filter.type === "all"} count={principals.length} label="All" onClick={() => setFilter(ALL)} />
            {regions.map((region) => (
              <Chip
                active={filter.type === "region" && filter.value === region.name}
                color={REGION_COLORS[region.name]}
                count={region.count}
                key={region.name}
                label={region.name}
                onClick={() => setFilter({ type: "region", value: region.name })}
              />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <p aria-live="polite" className="text-xs tabular-nums text-ink-soft">
              {filter.type === "all" ? `${principals.length} principals` : `${shown} of ${principals.length} highlighted`}
            </p>
            <label className="relative" htmlFor="principals-table-country">
              <span className="sr-only">Highlight by country</span>
              <select
                className="appearance-none rounded-full border border-black/10 bg-white py-2 pl-3.5 pr-9 text-xs font-semibold text-ink transition hover:border-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
                id="principals-table-country"
                onChange={(event) =>
                  setFilter(event.target.value ? { type: "country", value: event.target.value } : ALL)
                }
                value={filter.type === "country" ? filter.value : ""}
              >
                <option value="">Any country</option>
                {countries.map((country) => (
                  <option key={country.name} value={country.name}>
                    {country.name} ({country.count})
                  </option>
                ))}
              </select>
              <FiChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft"
              />
            </label>
          </div>
        </div>
      </div>

      <div
        className="flex flex-wrap justify-center gap-2 xl:grid xl:max-h-[calc(var(--rows)*158px_-_8px)] xl:min-h-0 xl:flex-1 xl:grid-cols-11 xl:[grid-template-rows:repeat(var(--rows),minmax(0,1fr))]"
        style={{ "--rows": wideRows }}
      >
        {principals.map((principal) => (
          <Tile dimmed={!matches(principal, filter)} key={principal.slug} principal={principal} />
        ))}
      </div>
    </div>
  );
}
