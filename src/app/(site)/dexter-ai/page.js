import DexterJourneyHero from "@/components/home/DexterJourneyHero";
import { buildDynamicMetadata } from "@/data/pageSeo";

// Through the shared builder so the page's canonical is its own address (it
// fell back to the home page's) and it gets the site's Open Graph tags.
export const metadata = buildDynamicMetadata({
  path: "/dexter-ai",
  title: "Dexter AI Lab Guide | Inkarp",
  description:
    "Explore laboratory workflows with Dexter, Inkarp's AI-powered guide for finding the right scientific solution and support path.",
});

export default function DexterAiPage() {
  return (
    <main>
      <DexterJourneyHero />
    </main>
  );
}
