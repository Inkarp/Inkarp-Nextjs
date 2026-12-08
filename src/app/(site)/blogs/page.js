import BlogsPage from"@/components/blogs/BlogsPage";
import PageBreadcrumbs, { BreadcrumbJsonLd } from"@/components/common/PageBreadcrumbs";
import { buildPageMetadata } from"@/data/pageSeo";

export const metadata = buildPageMetadata("/blogs");

// One list of every post with a search box; there are no category tabs, so an
// old /blogs?category=... link simply shows the full list.
export default function Blogs() {
  return (
    <>
      <BreadcrumbJsonLd path="/blogs" />
      <PageBreadcrumbs path="/blogs" tone="neutral" />
      <BlogsPage />
    </>
  );
}
