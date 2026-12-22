import { notFound } from"next/navigation";
import BlogDetailsPage from"@/components/blogs/BlogDetailsPage";
import { BreadcrumbJsonLd } from"@/components/common/PageBreadcrumbs";
import { getPostBySlug, posts } from"@/data/blogs";
import { buildDynamicMetadata } from"@/data/pageSeo";
import { blogPostingJsonLdHtml } from"@/lib/blogJsonLd";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title:"Blog - Inkarp Instruments" };
  }

  return buildDynamicMetadata({
    path: `/blogs/${post.slug}`,
    title: `${post.title} - Inkarp Instruments`,
    description: post.excerpt,
    keywords: post.tags?.join(", "),
    image: post.image,
    imageAlt: post.title,
  });
}

export default async function BlogDetails({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <BreadcrumbJsonLd
        trail={[
          { label:"Blogs", href:"/blogs" },
          { label: post.title, href: `/blogs/${post.slug}` },
        ]}
      />
      <script
        dangerouslySetInnerHTML={{ __html: blogPostingJsonLdHtml(post) }}
        type="application/ld+json"
      />
      <BlogDetailsPage post={post} />
    </>
  );
}
