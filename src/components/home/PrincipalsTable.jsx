import PrincipalsTableGrid from "@/components/home/PrincipalsTableGrid";
import RecTag from "@/components/home/RecTag";
import { getPrincipalLogo } from "@/data/products/principalLogos";
import { getAllProducts, getPrincipalBySlug, productPrincipals } from "@/data/products/principals";

// Region (for the region filter) per country of origin. A country missing
// here still shows, but only under "All" and the country dropdown.
const COUNTRY_REGION = {
  Canada: "North America",
  China: "Asia",
  "Czech Republic": "Europe",
  Denmark: "Europe",
  France: "Europe",
  Germany: "Europe",
  Hungary: "Europe",
  India: "Asia",
  Italy: "Europe",
  Japan: "Asia",
  Netherlands: "Europe",
  "South Korea": "Asia",
  Spain: "Europe",
  Switzerland: "Europe",
  "United Kingdom": "Europe",
  "United States of America": "North America",
};

const REGION_ORDER = ["Europe", "North America", "Asia"];

// The globe section's principals, plus RotaChrom and LUMICKS, which now have
// catalogue pages. Being has none, so its tile opens its own website.
const CATALOGUE_EXTRAS = ["rotachrom", "lumicks"];
const BEING = { slug: "being", principalName: "Being", countryOfOrigin: "China", href: "https://beinglab.co.in/" };

function countriesOf(countryOfOrigin = "") {
  return countryOfOrigin
    .split(/\s*&\s*/)
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => ({ name, region: COUNTRY_REGION[name] ?? null }));
}

/**
 * "The table of principals": every principal as a tile (logo and products on
 * the site), with region / country filters. Data is trimmed here on the server
 * so the browser only gets what the tiles and filters use.
 */
export default function PrincipalsTable() {
  // The same counts as the products page's brand filter, so a tile's number
  // matches what its link shows.
  const productCounts = getAllProducts().reduce((counts, product) => {
    counts.set(product.principalSlug, (counts.get(product.principalSlug) ?? 0) + 1);
    return counts;
  }, new Map());

  const listed = new Set(productPrincipals.map((principal) => principal.slug));
  const extras = CATALOGUE_EXTRAS.filter((slug) => !listed.has(slug))
    .map((slug) => getPrincipalBySlug(slug))
    .filter(Boolean);

  const principals = [...productPrincipals, ...extras, BEING]
    .map((principal) => ({
      slug: principal.slug,
      name: principal.principalName,
      href: principal.href ?? `/products?brand=${principal.slug}`,
      external: Boolean(principal.href),
      logo: getPrincipalLogo(principal.slug) ?? null,
      count: principal.href ? null : productCounts.get(principal.slug) ?? 0,
      countries: countriesOf(principal.countryOfOrigin),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

  const countryCounts = new Map();
  const regionCounts = new Map();
  principals.forEach((principal) => {
    principal.countries.forEach((country) => {
      countryCounts.set(country.name, (countryCounts.get(country.name) ?? 0) + 1);
    });
    new Set(principal.countries.map((country) => country.region).filter(Boolean)).forEach((region) => {
      regionCounts.set(region, (regionCounts.get(region) ?? 0) + 1);
    });
  });

  const countries = [...countryCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const regions = REGION_ORDER.filter((region) => regionCounts.has(region)).map((region) => ({
    name: region,
    count: regionCounts.get(region),
  }));

  // From 1280px wide the section is exactly one screen below the header (the
  // cards stop growing on tall monitors and the content sits centred);
  // narrower screens scroll through it as usual.
  return (
    <section
      className="relative border-t border-black/[0.05] bg-[#f1f3f6] px-4 py-[78px] sm:px-6 lg:px-8 xl:flex xl:h-[calc(100svh_-_var(--header-spacer,0px))] xl:flex-col xl:py-6"
      id="principals-table"
    >
      <PrincipalsTableGrid
        countries={countries}
        intro={
          <div className="min-w-0">
            <RecTag>Our Principals</RecTag>
            <h2 className="text-balance text-[26px] font-semibold tracking-tight text-ink sm:text-4xl">
              A global network of scientific leaders
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft sm:text-base xl:mt-2 xl:max-w-none">
              We represent {principals.length} principals across {countries.length} countries. Pick a region or a
              country to see who we bring to Indian labs.
            </p>
          </div>
        }
        principals={principals}
        regions={regions}
      />
    </section>
  );
}
