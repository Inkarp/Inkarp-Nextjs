import FollowBlueprint from "@/components/connect/FollowBlueprint";
import { buildDynamicMetadata } from "@/data/pageSeo";

// The page the QR code in the Inkarp diary opens: Inkarp's channels on one
// screen. Outside the (site) group on purpose (no header, footer or chat
// widgets). The address is printed, so it must never change. Kept out of
// search results and the sitemap: it is for diary readers.
export const metadata = {
  ...buildDynamicMetadata({
    path: "/follow",
    title: "Follow Inkarp | LinkedIn, YouTube, Instagram, Facebook and X",
    description:
      "Follow Inkarp Instruments on LinkedIn, YouTube, Instagram, Facebook and X, or chat with us on WhatsApp.",
  }),
  robots: { index: false, follow: true },
};

export default function FollowPage() {
  return <FollowBlueprint />;
}
