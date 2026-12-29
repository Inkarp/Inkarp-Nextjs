import WebinarsPage from "@/components/webinars/WebinarsPage";
import PageBreadcrumbs, { BreadcrumbJsonLd } from "@/components/common/PageBreadcrumbs";
import { getServerNow } from "@/components/webinars/serverNow";
import { buildPageMetadata } from "@/data/pageSeo";

export const metadata = buildPageMetadata("/webinars");

// Put together again every hour, so the page search engines read moves on to
// the next webinar without a new deployment.
export const revalidate = 3600;

export default function Webinars() {
  return (
    <>
      <BreadcrumbJsonLd path="/webinars" />
      <PageBreadcrumbs path="/webinars" />
      <WebinarsPage initialNow={getServerNow()} />
    </>
  );
}
