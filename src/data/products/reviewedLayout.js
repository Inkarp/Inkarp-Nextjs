// Product pages on the layout reviewed with the manager on 18 Dec 2026 (built
// first at /products-preview/core-style):
// - the key figures as light grey cards in the hero, in place of the stats
//   stage (the 3D model) under it;
// - shorter workflow steps, about two to a screen;
// - the method comparison with its heading on the left and one row per
//   parameter on the right, the columns side by side;
// - the FAQ with its heading, search and categories on the left and the
//   questions on the right.
// Every other product page keeps the 3D stage, the full-height steps, the
// comparison table and the FAQ as they were. Add a slug here to move another page to this layout.
const REVIEWED_LAYOUT = new Set(["hei-vap-core-rotary-evaporator"]);

export const hasReviewedLayout = (slug) => REVIEWED_LAYOUT.has(slug);
