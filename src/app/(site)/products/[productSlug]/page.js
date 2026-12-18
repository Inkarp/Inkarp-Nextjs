import Link from "next/link";
import { productWorkflows } from "@/data/productWorkflows";
import AddToQuoteButton from "@/components/products/AddToQuoteButton";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FiArrowRight, FiCheck, FiChevronRight, FiGlobe, FiMail, FiShield } from "react-icons/fi";
import { FaHome } from "react-icons/fa";
import { LuFlaskRound } from "react-icons/lu";
import EmptyStateIcon from "@/components/common/EmptyStateIcon";
import * as CountryFlagIcons from "country-flag-icons/react/3x2";
import RecTag from "@/components/home/RecTag";
import { getAllProducts, getProductBySlug } from "@/data/products/principals";
import { getCountryFlagCodes } from "@/data/products/countryFlags";
import { buildDynamicMetadata } from "@/data/pageSeo";
import UniversalProductPage from "@/components/products/UniversalProductPage";
import LeadText from "@/components/products/sections/LeadText";
// import CustomerReviews from "@/components/products/sections/CustomerReviews";
import TechnicalSpecsTable from "@/components/products/TechnicalSpecsTable";
import ProductImageGallery from "@/components/products/ProductImageGallery";
import HeiVapSpin from "@/components/products/HeiVapSpin";
import ProductImageZoom from "@/components/products/ProductImageZoom";
import RequestQuoteButton from "@/components/products/RequestQuoteButton";
import CompareSiblings from "@/components/products/CompareSiblings";
import AnalyticaShowcaseBadge from "@/components/products/AnalyticaShowcaseBadge";
import RecordProductView from "@/components/products/RecordProductView";
import FinderProductPrompt from "@/components/solution-finder/FinderProductPrompt";
import { inferFinderObjective } from "@/lib/finderPlacement";
import CatalogueDownloadButton from "@/components/products/CatalogueDownloadButton";
import { getProductCatalogue } from "@/data/productCatalogues";
import { getHeroDrawingKind, getWorkflowDiagramKind } from "@/data/products/heroDrawings";
import HeroDrawing from "@/components/products/HeroDrawing";
import { HeroReadouts } from "@/components/products/preview/WatchItRun";
import { hasReviewedLayout } from "@/data/products/reviewedLayout";

const DEFAULT_AUTHORIZED_REGION = "India";

const DEFAULT_PRODUCT_SERVICE_PILLS = [
  "Installation",
  "Training",
  "AMC",
  "Application support",
  "HQ Support",
];
export async function generateMetadata({ params }) {
  const { productSlug } = await params;
  const product = getProductBySlug(productSlug);
  if (!product) return { title: "Product Not Found - Inkarp" };
  const principalName = product.principalName || product.brand || "Inkarp";
  return buildDynamicMetadata({
    path: `/products/${product.slug}`,
    title:
      product.metaTitle ??
      `${product.name} — Authorized Distributor & Service Provider in India | Inkarp | ${principalName}`,
    description:
      product.metaDescription ??
      `Inkarp is the authorized distributor & service provider for the ${principalName} ${product.name} in India. Get price, demo, installation, AMC & spare parts. Enquire Now.`,
    keywords: product.metaKeywords,
    image: product.image,
    imageAlt: product.imageAlt ?? product.name,
  });
}

export default async function ProductPage({ params }) {
  const { productSlug } = await params;
  const product = getProductBySlug(productSlug);
  if (!product) notFound();
  const productCatalogue = getProductCatalogue(product);

  const categorySiblings = getAllProducts()
    .filter((p) => p.category === product.category && p.slug !== product.slug);
  // A page may name its own related products (opt-in `relatedSlugs`, from the
  // product document's Related Products list); otherwise its category siblings.
  const namedRelated = (product.relatedSlugs ?? [])
    .map((slug) => getProductBySlug(slug))
    .filter((p) => p && p.slug !== product.slug);
  const relatedProducts = namedRelated.length > 0 ? namedRelated.slice(0, 4) : categorySiblings.slice(0, 4);
  // Only what the compare shortlist stores - not whole product objects - reaches the client.
  const toCompareItem = (p) => ({
    slug: p.slug,
    principalSlug: p.principalSlug,
    principalName: p.principalName,
    name: p.name,
    image: p.image ?? "",
    imageAlt: p.imageAlt ?? p.name,
    category: p.category ?? "",
    apiPath: p.apiPath,
  });

  const isRichPage = !!(product.inPageNav || product.simulator || product.quiz);
  const servicePills = DEFAULT_PRODUCT_SERVICE_PILLS;
  // `heroBadge` lets a product show its source document's own distributor line.
  const distributorNote = product.heroBadge ?? `Authorized Distributor & Service Provider in ${product.authorizedRegion || DEFAULT_AUTHORIZED_REGION}`;
  const countryFlagCodes = getCountryFlagCodes(product.countryOfOrigin);
  // `overview` is a plain string on most products, but a { body: [...] } object
  // on the newer flat-schema Mettler Toledo pages — guard against both shapes.
  const overviewIsString = typeof product.overview === "string";
  const heroLead =
    product.longForm?.heroLead ??
    (overviewIsString ? product.overview : product.subhead) ??
    "";
  const heroParagraphs = product.longForm?.heroParagraphs ?? [];
  const ctaHref = isRichPage ? "#booking" : "/contact-us";
  const heroHookMatch = overviewIsString
    ? product.overview.match(/^(.*?)(?=\s+(?:The Hei-FLOW|The Heidolph)\b)/)
    : null;
  const heroHook = product.longForm?.heroHook ?? heroHookMatch?.[1]?.trim();
  const showHeroHook = Boolean(heroHook && heroLead && !heroLead.startsWith(heroHook));
  const heroDrawingKind = getHeroDrawingKind(product.slug);
  // Reviewed layout (data/products/reviewedLayout.js): the key figures sit in
  // the hero as light grey cards, in place of the stats stage under it.
  const reviewedLayout = hasReviewedLayout(product.slug);

  const faqJsonLd = product.faqs?.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  } : null;

  return (
    <main className="bg-white text-ink" data-scroll-skip>
      <RecordProductView product={product} />
      <CompareSiblings category={product.category} items={categorySiblings.map(toCompareItem)} product={toCompareItem(product)} />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <nav aria-label="Breadcrumb" className="border-y border-line-light bg-parchment-alt px-4 py-3 text-sm text-ink-soft sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Link aria-label="Home" className="inline-flex size-8 items-center justify-center border border-line-light bg-white text-red transition hover:border-red" href="/">
            <FaHome aria-hidden="true" />
          </Link>
          <FiChevronRight className="text-red" />
          <Link className="transition hover:text-red" href="/products">Products</Link>
          <FiChevronRight className="text-red" />
          <span className="truncate text-ink">{product.name}</span>
        </div>
      </nav>

      {/* `relative` without a z-index on the section and grid: the drawing paints
          under the grid, and the hero's own pop-ups (catalogue form) keep
          their z-index against the whole page. */}
      <section className="relative bg-white px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-8">
        {heroDrawingKind ? <HeroDrawing kind={heroDrawingKind} /> : null}
        <div className="relative grid w-full gap-10 lg:grid-cols-[7fr_3fr] lg:items-center">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {/* The same height as the category and origin chips beside it (34 px):
                  the logo fills the height and its width follows its shape, so a
                  square logo (Mettler Toledo, BWB, Implen) no longer stands taller
                  than the row; very wide logos are capped in width instead. */}
              {product.principalImage ? (
                <div className="inline-flex h-[34px] items-center border border-line-light bg-white px-3 py-1">
                  <Image
                    alt={product.principalName}
                    className="h-full w-auto max-w-[110px] object-contain"
                    // Twice the drawn size: sharp on high-density screens, and CSS
                    // scales both sides (no "only one side modified" warning).
                    height={48}
                    src={product.principalImage}
                    width={160}
                  />
                </div>
              ) : null}

              {product.category && (
                product.manufacturerUrl ? (
                  <a
                    href={product.manufacturerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`View ${product.name} on the ${product.principalName} website`}
                    className="border border-line-light bg-parchment-alt px-3 py-2 text-xs font-semibold text-ink-soft"
                  >
                    {product.category}
                  </a>
                ) : (
                  <span className="border border-line-light bg-parchment-alt px-3 py-2 text-xs font-semibold text-ink-soft">
                    {product.category}
                  </span>
                )
              )}

              {product.countryOfOrigin && (
                <span className="inline-flex items-center gap-1.5 border border-line-light bg-parchment-alt px-3 py-2 text-xs font-semibold text-ink-soft">
                  {countryFlagCodes.length > 0 ? (
                    <span className="inline-flex items-center gap-1">
                      {countryFlagCodes.map((code) => {
                        const FlagIcon = CountryFlagIcons[code];
                        return FlagIcon ? (
                          <FlagIcon key={code} className="h-3 w-4 shrink-0 rounded-[1px]" title={code} />
                        ) : null;
                      })}
                    </span>
                  ) : (
                    <FiGlobe className="h-3.5 w-3.5 text-red" />
                  )}
                  Made in {product.countryOfOrigin}
                </span>
              )}
            </div>

            <h1 className=" text-2xl font-semibold leading-[1.15] tracking-tight text-ink sm:text-[32px] lg:text-[34px]">
              {product.name}
            </h1>
            <h2 className="mt-4 inline-flex items-center gap-2 rounded-full border border-red/30 bg-red/5 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-red">
              <FiShield className="h-4 w-4 shrink-0" aria-hidden="true" />
              {distributorNote}
            </h2>

            <div className="mt-4">
              <AnalyticaShowcaseBadge principalSlug={product.principalSlug} productSlug={product.slug} />
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {servicePills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red/30 bg-red/5 px-3.5 py-1.5 text-xs font-semibold text-red"
                >
                  <FiCheck className="h-3 w-3 shrink-0" />
                  {pill}
                </span>
              ))}
            </div>
            {reviewedLayout ? <HeroReadouts stats={product.longForm?.stats ?? product.stats ?? []} tone="light" /> : null}
            {showHeroHook ? (
              <p className="mt-5 text-lg font-normal leading-7 tracking-tight text-ink sm:text-xl">
                {heroHook}
              </p>
            ) : null}
            {heroParagraphs.length > 0 ? (
              heroParagraphs.map((paragraph, index) => (
                <p
                  className={`text-sm leading-6 text-ink-soft sm:text-base ${
                    index === 0 ? "mt-5 font-medium text-ink" : "mt-2"
                  }`}
                  key={index}
                >
                  <LeadText text={paragraph} />
                </p>
              ))
            ) : (
              <p className="mt-5 text-sm leading-6 text-ink-soft sm:text-base">
                <LeadText text={heroLead} />
              </p>
            )}
          </div>

          <div className="relative self-center border border-line-light bg-parchment-alt p-3 before:absolute before:left-[-1px] before:top-[-1px] before:h-4 before:w-4 before:border-l-[1.5px] before:border-t-[1.5px] before:border-red before:content-[''] after:absolute after:bottom-[-1px] after:right-[-1px] after:h-4 after:w-4 after:border-b-[1.5px] after:border-r-[1.5px] after:border-red after:content-['']">
            {product.images?.length > 0 ? (
              <ProductImageGallery images={product.images} productName={product.name} />
            ) : (
              <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden border border-line-light bg-white sm:min-h-[280px] lg:min-h-[300px]">
                {product.image ? (
                  <Image
                    alt={product.imageAlt ?? product.name}
                    className="mx-auto max-h-[340px] w-full object-contain p-4 transition duration-500 hover:scale-105"
                    height={700}
                    src={product.image}
                    width={700}
                    priority
                  />
                ) : (
                  <div className="flex aspect-square w-full flex-col items-center justify-center gap-3 text-sm text-ink-soft">
                    <EmptyStateIcon icon={LuFlaskRound} className="" />
                    Product image coming soon
                  </div>
                )}
                <ProductImageZoom alt={product.imageAlt ?? product.name} src={product.image} />
              </div>
            )}
            {product.slug === "hei-vap-core-rotary-evaporator" && <HeiVapSpin />}
            {product.slug === "refrigerated-heated-circulating-bath" && product.principalSlug === "polyscience" ? (
              <details id="product-360-view" open className="mt-3 scroll-mt-36 border border-red/30 bg-white">
                <summary className="cursor-pointer bg-red px-4 py-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-red">
                  360° View — PolyScience calibration bath demo
                </summary>
                <p className="px-4 pb-3 text-sm text-ink-soft">
                  Drag to rotate a related PolyScience calibration bath. The demo shows a separate model from this product listing.
                </p>
                <iframe
                  allowFullScreen
                  className="aspect-[1000/882] w-full border-0"
                  loading="lazy"
                  src="https://polysciencestorage.z14.web.core.windows.net/Calibration-Bath/iframe.html"
                  title="Interactive 360-degree view of a PolyScience calibration bath"
                />
                <a
                  className="inline-block px-4 py-3 text-sm font-semibold text-red underline"
                  href="https://polysciencestorage.z14.web.core.windows.net/Calibration-Bath/index.html"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open the 360° demo in a new tab
                </a>
              </details>
            ) : null}
            <ProductImageActions
              catalogue={productCatalogue}
              href={ctaHref}
              product={product}
              secondary={product.heroSecondaryCta}
            />
          </div>
        </div>
      </section>

      <div id="product-details">
        {isRichPage ? <UniversalProductPage hasCatalogue={Boolean(productCatalogue)} product={product} reviewedLayout={reviewedLayout} workflowDiagram={getWorkflowDiagramKind(product)} workflowSection={productWorkflows[product.slug]} /> : <LegacyProductContent product={product} />}
      </div>

      <FinderProductPrompt
        objective={inferFinderObjective(product.name, product.workflowTags?.join(" "))}
        productName={product.name}
      />

      {/* <CustomerReviews reviews={product.reviews} /> */}

      {relatedProducts.length > 0 && (
        <section className="lab-pattern bg-parchment-alt px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <RecTag>Related Products</RecTag>
                <h2 className="text-[26px] font-semibold tracking-tight text-ink sm:text-4xl">
                  More from this product family.
                </h2>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <article key={`${item.principalSlug}-${item.slug}`} className="group flex flex-col border border-line-light bg-white p-4 transition hover:border-red/50">
                  <div className="aspect-square w-full overflow-hidden border border-line-light bg-parchment-alt">
                    {item.image ? (
                      <Image
                        alt={item.name}
                        className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                        height={300}
                        src={item.image}
                        width={300}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-ink-soft">No image</div>
                    )}
                  </div>
                  <h3 className="mt-4 text-sm font-semibold tracking-tight text-ink">{item.name}</h3>
                  <Link className="mt-auto inline-flex items-center justify-center gap-1.5 border border-line-light bg-white px-4 py-2.5 text-xs font-semibold text-ink transition hover:border-red hover:text-red" href={item.href}>
                    View details <FiArrowRight className="text-red" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

const DUO_REQUEST_QUOTE_CLASS =
  "inline-flex h-14 w-full items-center justify-center gap-1.5 border border-rose-200 bg-rose-50 px-2 text-sm font-semibold text-rose-700 transition hover:-translate-y-0.5 hover:bg-rose-100";

function ProductImageActions({ catalogue, href, product, secondary }) {
  return (
    <div className="mt-3 space-y-2">
      <div className="grid grid-cols-2 gap-2">
        <RequestQuoteButton className={DUO_REQUEST_QUOTE_CLASS} href={href} product={product} />
        <AddToQuoteButton product={product} variant="duo" />
      </div>
      {catalogue ? (
        <CatalogueDownloadButton productName={product.name} productSlug={product.slug} />
      ) : null}
      {secondary?.label && (
        <Link
          href={secondary.href ?? "/contact-us"}
          className="inline-flex h-14 w-full items-center justify-center border border-line-light bg-white px-6 text-base font-semibold text-ink transition hover:-translate-y-0.5 hover:border-red hover:text-red"
        >
          {secondary.label}
        </Link>
      )}
    </div>
  );
}

function LegacyProductContent({ product }) {
  const lf = product.longForm;
  const sections = lf?.sections ?? [];
  const rawApplications = product.processApplication ? [product.processApplication] : product.applications ?? [];
  const applications = rawApplications
    .map((application) => {
      if (application && typeof application === "object") {
        return application.title || application.name || application.label || application.description || "";
      }

      return application;
    })
    .filter(Boolean);

  return (
    <>
      {product.technicalSpecs?.length > 0 && (
        <section className="bg-parchment-alt px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            <RecTag>Specifications</RecTag>
            <h2 className="text-[26px] font-semibold tracking-tight text-ink sm:text-4xl">Technical specifications.</h2>
            <div className="mt-8">
              <TechnicalSpecsTable
                note="Confirm final specifications, accessories, and configuration with Inkarp before ordering."
                specs={product.technicalSpecs}
              />
            </div>
          </div>
        </section>
      )}

      {applications.length > 0 && (
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            <RecTag>Applications</RecTag>
            <h2 className="text-[26px] font-semibold tracking-tight text-ink sm:text-4xl">Where this product fits.</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {applications.map((application) => (
                <div key={application} className="flex items-start gap-3 border border-line-light bg-parchment p-4">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center bg-red/8 text-red">
                    <FiCheck className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-semibold leading-6 text-ink">{application}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {sections.map((section, i) => (
        <section key={section.title} className={`px-4 py-16 sm:px-6 lg:px-8 ${i % 2 === 1 ? "bg-parchment-alt" : "bg-white"}`}>
          <div className="mx-auto max-w-[1180px]">
            {section.eyebrow && <RecTag>{section.eyebrow}</RecTag>}
            <h2 className="text-[26px] font-semibold tracking-tight text-ink sm:text-4xl">{section.title}</h2>
            {section.description && <p className="mt-3 mb-7 max-w-3xl text-sm leading-7 text-ink-soft">{section.description}</p>}
            {section.body?.map((p, pi) => <p key={pi} className="mb-4 max-w-4xl text-sm leading-7 text-ink-soft">{p}</p>)}
            {section.cards?.length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {section.cards.map((c) => (
                  <div key={c.title} className="border border-line-light bg-white p-5">
                    <h3 className="text-base font-semibold tracking-tight text-ink">{c.title}</h3>
                    {c.description && <p className="mt-2 text-sm leading-6 text-ink-soft">{c.description}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      {lf?.cta && (
        <section className="bg-parchment-alt px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-6 border border-line-light bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <RecTag>{lf.cta.eyebrow}</RecTag>
              <h2 className="text-[26px] font-semibold tracking-tight text-ink sm:text-4xl">{lf.cta.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-soft">{lf.cta.description}</p>
            </div>
            <Link href={lf.cta.href ?? "/contact-us"} className="inline-flex items-center justify-center border border-rose-200 bg-rose-50 px-6 py-3.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100">
              {lf.cta.label} <FiArrowRight className="ml-2" />
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
