import { watchForUpdates } from "@/lib/siteUpdate";

watchForUpdates();

// Next.js calls this the moment a visitor heads for another page of the site
// (a link, a menu, the back button): the page loader comes up until that page
// is ready. See src/components/common/pageLoaderScript.js.
export function onRouterTransitionStart(url, navigationType) {
  window.__pageLoader?.leave(url, navigationType);
}
