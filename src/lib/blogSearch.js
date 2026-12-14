import { blogPrincipals } from "@/data/blogPrincipals";
import { posts } from "@/data/blogs";

// One blog search, used by the blogs page's search box and by the header search
// (through /api/search?blogs=1), so both find the same posts.
//
// What it looks in: `main` holds the post's principal (brand), so a brand name
// finds every post about it even when the title doesn't say it, plus the title,
// excerpt and tags; `body` is the article text and FAQs.
const SEARCH_INDEX = new Map(
  posts.map((post) => [
    post.id,
    {
      main: [blogPrincipals[post.slug], post.title, post.excerpt, ...(post.tags || [])].join(" ").toLowerCase(),
      body: (post.sections || [])
        .map((section) => {
          if (section.type === "text") return section.content;
          if (section.type === "faq") return (section.content || []).map((item) => `${item.q} ${item.a}`).join(" ");
          return "";
        })
        .join(" ")
        .toLowerCase(),
    },
  ])
);

// Every word of the query must appear somewhere in the post, in any order.
// Posts that match in `main` come first, then ones that match only in the text.
export function searchPosts(query = "") {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return posts;
  return posts
    .map((post, order) => {
      const { main, body } = SEARCH_INDEX.get(post.id);
      if (!words.every((word) => main.includes(word) || body.includes(word))) return null;
      return { post, order, inMain: words.every((word) => main.includes(word)) };
    })
    .filter(Boolean)
    .sort((a, b) => Number(b.inMain) - Number(a.inMain) || a.order - b.order)
    .map(({ post }) => post);
}

/** Only the fields a header-search result shows. */
export function toBlogSearchResult(post) {
  return {
    title: post.title,
    slug: post.slug,
    href: `/blogs/${post.slug}`,
    principal: blogPrincipals[post.slug] ?? "",
    excerpt: post.excerpt ?? "",
  };
}
