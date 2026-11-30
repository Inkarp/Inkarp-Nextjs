import Link from "next/link";

export const metadata = {
  title: "Our Story preview | Inkarp",
};

// The Our Story preview now opens directly at /our-story-preview. This old
// address only points there with a link: no automatic redirect (none on this
// site; the SEO team handles moved addresses).
export default function VoicesPreview() {
  return (
    <main className="mx-auto max-w-[1180px] px-4 py-20 sm:px-6 lg:px-8" data-scroll-skip>
      <p className="text-base text-ink-soft">
        The Our Story preview has moved to{" "}
        <Link className="font-semibold text-red hover:underline" href="/our-story-preview">
          /our-story-preview
        </Link>
        .
      </p>
    </main>
  );
}
