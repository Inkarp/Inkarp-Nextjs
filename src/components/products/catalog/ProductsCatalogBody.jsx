import ProductFilterForm from "@/components/products/ProductFilterForm";
import ProductResultsGrid from "@/components/products/ProductResultsGrid";
import StickyProductSearch from "@/components/products/StickyProductSearch";
import { PRODUCT_LIST_ID } from "@/lib/productListHref";

/** Everything under the /products hero: the sticky search and filters, and the results. */
export default function ProductsCatalogBody({
  applicationOptions,
  brandOptions,
  closest,
  correctedTo,
  filters,
  industryOptions,
  productCards,
  selectedApplications,
  selectedBrands,
  selectedIndustries,
  totalProducts,
}) {
  const key = [filters.q, filters.exact, selectedBrands.join("|"), selectedIndustries.join("|"), selectedApplications.join("|")].join("-");

  return (
    <>
        {/* Where links to a filtered list land: the search bar right under the
            header, the products below it. The bar is sticky, so it cannot be the
            landing point itself. */}
        <div aria-hidden="true" className="scroll-mt-20" id={PRODUCT_LIST_ID} />
        <StickyProductSearch>
          <ProductFilterForm
            key={key}
            applicationOptions={applicationOptions}
            brandOptions={brandOptions}
            closest={closest}
            correctedTo={correctedTo}
            industryOptions={industryOptions}
            productCount={productCards.length}
            query={filters.q}
            selectedApplications={selectedApplications}
            selectedBrands={selectedBrands}
            selectedIndustries={selectedIndustries}
            totalCount={totalProducts}
          />
        </StickyProductSearch>

        <section className="bg-parchment-alt px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1180px]">
            <ProductResultsGrid
              key={key}
              // Picking a brand is a deliberate, narrow choice — show that
              // principal's full range at once rather than in scroll-loaded
              // batches. Other filters keep the batched default.
              initialVisibleCount={selectedBrands.length ? productCards.length : undefined}
              products={productCards}
              query={filters.q}
            />
          </div>
        </section>
    </>
  );
}
