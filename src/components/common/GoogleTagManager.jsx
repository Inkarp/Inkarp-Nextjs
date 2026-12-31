// Google Tag Manager, container GTM-NJTRND4H: the same one the previous website
// used, so Google Analytics (G-SVJ65LRH26) carries on in the same property. The
// code is the one the SEO team sent on 31 Dec 2026 plus Google's <noscript>
// part. Which tags run (Analytics, Google Ads, Clarity, LinkedIn, the cookie
// pop-up) is set in Tag Manager, not here.
//
// Only the built site loads it: `npm run dev` stays out of the statistics.
// The site's own events (lib/analytics.js, lib/quoteBasket.js) go to the same
// dataLayer.

const GTM_ID = "GTM-NJTRND4H";
const ENABLED = process.env.NODE_ENV === "production";

const DATA_LAYER_SCRIPT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;

/** For <head>. */
export function GoogleTagManagerHead() {
  if (!ENABLED) return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: DATA_LAYER_SCRIPT }} />
      <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
    </>
  );
}

/** First thing in <body>: for visitors without JavaScript. */
export function GoogleTagManagerNoScript() {
  if (!ENABLED) return null;
  return (
    <noscript>
      <iframe
        height="0"
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
        width="0"
      />
    </noscript>
  );
}
