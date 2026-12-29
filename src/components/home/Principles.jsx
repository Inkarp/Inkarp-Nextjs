import PrincipalsGlobe from "@/components/home/PrincipalsGlobe";
import { getJsonCatalogPrincipalBySlug } from "@/data/principals/catalog";
import { productPrincipals } from "@/data/products/principals";

// Principals whose products live only in the JSON catalogue (not in
// productPrincipals), shown like every other brand: on the globe under their
// country, counted, and linked to their products.
const CATALOG_ONLY_PRINCIPALS = ["rotachrom", "lumicks"];

/**
 * The globe only needs a name, a country and a slug per principal. Importing the
 * catalogue inside the client component pulled all 371 products' data into the
 * browser with it, so the list is trimmed here on the server instead.
 */
export default function Principles({ flask = false }) {
  const principals = [
    ...productPrincipals,
    ...CATALOG_ONLY_PRINCIPALS.map(getJsonCatalogPrincipalBySlug).filter(Boolean),
  ].map((principal) => ({
    principalName: principal.principalName,
    countryOfOrigin: principal.countryOfOrigin,
    slug: principal.slug,
  }));

  return <PrincipalsGlobe flask={flask} principals={principals} />;
}
