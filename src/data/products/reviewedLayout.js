// Product pages on the layout reviewed with the manager on 18 Dec 2026:
// - the key figures as light grey cards in the hero, in place of the stats
//   bar under it;
// - Product information full width, with a datasheet backdrop;
// - the method comparison with its heading on the left and one row per
//   parameter on the right, the columns side by side.
// Every other product page keeps the stats bar, the 1180px Product information
// and the comparison table. The reviewed workflow (a compact scroll stage) and
// FAQ (heading, search and categories on the left) are on every product page.
// Add a slug here to move another page to this layout.
const REVIEWED_LAYOUT = new Set(["hei-vap-core-rotary-evaporator"]);

export const hasReviewedLayout = (slug) => REVIEWED_LAYOUT.has(slug);
