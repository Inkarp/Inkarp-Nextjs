// Links to a filtered product list ("?brand=…", "?q=…") open at the list
// itself. Without the "#…" part they open at the products page's banner, which
// looks the same for every brand, so nothing seems to have changed.
export const PRODUCT_LIST_ID = "product-results";

export const productListHref = (query) => `/products?${query}#${PRODUCT_LIST_ID}`;

export const brandProductsHref = (principalSlug) => productListHref(`brand=${principalSlug}`);

export const productSearchHref = (query) => productListHref(`q=${encodeURIComponent(query)}`);
