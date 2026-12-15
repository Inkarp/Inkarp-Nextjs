import Image from "next/image";
import Link from "next/link";
import { FaHome } from "react-icons/fa";
import { FiCheck, FiChevronRight, FiGlobe, FiShield } from "react-icons/fi";
import * as CountryFlagIcons from "country-flag-icons/react/3x2";
import AddToQuoteButton from "@/components/products/AddToQuoteButton";
import CatalogueDownloadButton from "@/components/products/CatalogueDownloadButton";
import ProductImageGallery from "@/components/products/ProductImageGallery";
import ProductImageZoom from "@/components/products/ProductImageZoom";
import RequestQuoteButton from "@/components/products/RequestQuoteButton";
import LeadText from "@/components/products/sections/LeadText";
import { getCountryFlagCodes } from "@/data/products/countryFlags";
import { getProductCatalogue } from "@/data/productCatalogues";

const SERVICE_PILLS = ["Installation", "Training", "AMC", "Application support", "HQ Support"];
const QUOTE_CLASS =
  "inline-flex h-14 w-full items-center justify-center gap-1.5 border border-rose-200 bg-rose-50 px-2 text-sm font-semibold text-rose-700 transition hover:-translate-y-0.5 hover:bg-rose-100";

/**
 * The live product hero (src/app/(site)/products/[productSlug]/page.js), the
 * same words, chips and the same two buttons under the photo (Enquire Now,
 * Add to Quote List), with a slot under the service pills for the preview's own take
 * on the page's key figures (`accent`), and an optional decoration behind the
 * photo (`photoBackdrop`).
 */
export default function PreviewHero({ product, accent = null, photoBackdrop = null }) {
  const catalogue = getProductCatalogue(product);
  const flags = getCountryFlagCodes(product.countryOfOrigin);
  const overviewIsString = typeof product.overview === "string";
  const heroLead = product.longForm?.heroLead ?? (overviewIsString ? product.overview : product.subhead) ?? "";
  const heroParagraphs = product.longForm?.heroParagraphs ?? [];
  const heroHook = product.longForm?.heroHook;
  const showHeroHook = Boolean(heroHook && heroLead && !heroLead.startsWith(heroHook));
  const distributorNote = product.heroBadge ?? `Authorized Distributor & Service Provider in ${product.authorizedRegion || "India"}`;

  return (
    <>
      <nav aria-label="Breadcrumb" className="border-y border-line-light bg-parchment-alt px-4 py-3 text-sm text-ink-soft sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Link aria-label="Home" className="inline-flex size-8 items-center justify-center border border-line-light bg-white text-red transition hover:border-red" href="/">
            <FaHome aria-hidden="true" />
          </Link>
          <FiChevronRight className="text-red" />
          <Link className="transition hover:text-red" href="/products">
            Products
          </Link>
          <FiChevronRight className="text-red" />
          <span className="truncate text-ink">{product.name}</span>
        </div>
      </nav>

      <section className="relative bg-white px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-8">
        <div className="relative grid w-full gap-10 lg:grid-cols-[7fr_3fr] lg:items-center">
          <div className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {product.principalImage ? (
                <div className="inline-flex h-[34px] items-center border border-line-light bg-white px-3 py-1">
                  <Image alt={product.principalName} className="h-full w-auto max-w-[110px] object-contain" height={48} src={product.principalImage} width={160} />
                </div>
              ) : null}
              {product.category ? <span className="border border-line-light bg-parchment-alt px-3 py-2 text-xs font-semibold text-ink-soft">{product.category}</span> : null}
              {product.countryOfOrigin ? (
                <span className="inline-flex items-center gap-1.5 border border-line-light bg-parchment-alt px-3 py-2 text-xs font-semibold text-ink-soft">
                  {flags.length > 0 ? (
                    flags.map((code) => {
                      const Flag = CountryFlagIcons[code];
                      return Flag ? <Flag className="h-3 w-4 shrink-0 rounded-[1px]" key={code} title={code} /> : null;
                    })
                  ) : (
                    <FiGlobe className="h-3.5 w-3.5 text-red" />
                  )}
                  Made in {product.countryOfOrigin}
                </span>
              ) : null}
            </div>

            <h1 className="text-2xl font-semibold leading-[1.15] tracking-tight text-ink sm:text-[32px] lg:text-[34px]">{product.name}</h1>
            <h2 className="mt-4 inline-flex items-center gap-2 rounded-full border border-red/30 bg-red/5 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-red">
              <FiShield aria-hidden="true" className="h-4 w-4 shrink-0" />
              {distributorNote}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {SERVICE_PILLS.map((pill) => (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red/30 bg-red/5 px-3.5 py-1.5 text-xs font-semibold text-red" key={pill}>
                  <FiCheck className="h-3 w-3 shrink-0" />
                  {pill}
                </span>
              ))}
            </div>
            {accent}
            {showHeroHook ? <p className="mt-5 text-lg font-normal leading-7 tracking-tight text-ink sm:text-xl">{heroHook}</p> : null}
            {heroParagraphs.length > 0 ? (
              heroParagraphs.map((paragraph, index) => (
                <p className={`text-sm leading-6 text-ink-soft sm:text-base ${index === 0 ? "mt-5 font-medium text-ink" : "mt-2"}`} key={index}>
                  <LeadText text={paragraph} />
                </p>
              ))
            ) : (
              <p className="mt-5 text-sm leading-6 text-ink-soft sm:text-base">
                <LeadText text={heroLead} />
              </p>
            )}
          </div>

          <div className="relative self-center">
            {photoBackdrop}
            <div className="relative border border-line-light bg-parchment-alt p-3 before:absolute before:left-[-1px] before:top-[-1px] before:h-4 before:w-4 before:border-l-[1.5px] before:border-t-[1.5px] before:border-red before:content-[''] after:absolute after:bottom-[-1px] after:right-[-1px] after:h-4 after:w-4 after:border-b-[1.5px] after:border-r-[1.5px] after:border-red after:content-['']">
              {product.images?.length > 0 ? (
                <ProductImageGallery images={product.images} productName={product.name} />
              ) : (
                <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden border border-line-light bg-white sm:min-h-[280px] lg:min-h-[300px]">
                  <Image alt={product.imageAlt ?? product.name} className="mx-auto max-h-[340px] w-full object-contain p-4 transition duration-500 hover:scale-105" height={700} priority src={product.image} width={700} />
                  <ProductImageZoom alt={product.imageAlt ?? product.name} src={product.image} />
                </div>
              )}
              <div className="mt-3 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <RequestQuoteButton className={QUOTE_CLASS} href="#booking" product={product} />
                  <AddToQuoteButton product={product} variant="duo" />
                </div>
                {catalogue ? <CatalogueDownloadButton productName={product.name} productSlug={product.slug} /> : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
