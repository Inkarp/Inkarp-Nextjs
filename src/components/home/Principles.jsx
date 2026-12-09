import PrincipalsGlobe from "@/components/home/PrincipalsGlobe";
import { productPrincipals } from "@/data/products/principals";

/**
 * The globe only needs a name, a country and a slug per principal. Importing the
 * catalogue inside the client component pulled all 371 products' data into the
 * browser with it, so the list is trimmed here on the server instead.
 */
// `globe={false}` shows the same section without the globe (PrincipalsGlobe);
// give a second copy on one page its own `id`.
export default function Principles({ flask = false, globe = true, id }) {
  const principals = productPrincipals.map((principal) => ({
    principalName: principal.principalName,
    countryOfOrigin: principal.countryOfOrigin,
    slug: principal.slug,
  }));

  return <PrincipalsGlobe flask={flask} globe={globe} id={id} principals={principals} />;
}
