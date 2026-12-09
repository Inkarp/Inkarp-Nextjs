// import Companies from "@/components/home/Companies";
import FlaskJourney from "@/components/home/FlaskJourney";
import HomeAboutHero from "@/components/home/HomeAboutHero";
import HomeCampaignSlider from "@/components/home/HomeCampaignSlider";
import HomeAchievements from "@/components/home/HomeAchievements";
import HomeClientReviews from "@/components/home/HomeClientReviews";
import HomeCurtainStage from "@/components/home/HomeCurtainStage";
import HomeEventsInsights from "@/components/home/HomeEventsInsights";
import HomeWorkflowWheel from "@/components/home/HomeWorkflowWheel";
import OrganizationJsonLd from "@/components/home/OrganizationJsonLd";
import Principles from "@/components/home/Principles";
import PrincipalsTable from "@/components/home/PrincipalsTable";
import { BreadcrumbJsonLd } from "@/components/common/PageBreadcrumbs";
import { getStripCampaigns, todayInIndia } from "@/data/campaigns";
import { buildPageMetadata } from "@/data/pageSeo";

export const metadata = buildPageMetadata("/");

// Re-render the homepage at most hourly so the campaign strip for today (IST)
// is already in the HTML rather than appearing after load.
export const revalidate = 3600;

// Label pinned to the top-right corner of each principals option (temporary).
const OPTION_TAG =
  "pointer-events-none absolute right-4 top-3 z-20 rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-sm sm:right-6 lg:right-8";

export default function Home() {
  const today = todayInIndia();
  const stripCampaigns = getStripCampaigns(today);
  // While a campaign asks for it (Christmas), the opening animation plays in
  // its festive look, and the pull tab replays it; otherwise the tab shows
  // "what we do". Decided here, so it is in the hourly-rebuilt HTML.
  const introTheme = stripCampaigns.find((campaign) => campaign.intro)?.intro;

  return (
    <>
      <main>
        <BreadcrumbJsonLd path="/" />
        <OrganizationJsonLd />
        {/* The theatre curtain hangs from the strip, under the header: the
            opening animation plays on it, then it rises into the strip; the
            candy-cane tab under the strip pulls it back down. */}
        <HomeCurtainStage theme={introTheme}>
          <HomeCampaignSlider initialSlides={stripCampaigns} initialToday={today} />
        </HomeCurtainStage>
        {/* `flask`: each section's landing spot for the sample that travels
            down the page (FlaskJourney). */}
        <HomeAboutHero flask />
        <HomeWorkflowWheel flask />
        <HomeAchievements flask />
        {/* <Companies /> */}
        {/* TEMPORARY comparison: two principals designs, one after the other,
            each tagged so reviewers can pick one. When chosen, keep that
            section (unwrapped), delete the other and remove both tags. */}
        <div className="relative">
          <p className={OPTION_TAG}>Option 1 · Globe</p>
          <Principles flask />
        </div>
        <div className="relative">
          <p className={OPTION_TAG}>Option 2 · Logo grid</p>
          <PrincipalsTable />
        </div>
        <HomeEventsInsights flask />
        <HomeClientReviews flask />
      </main>
      <FlaskJourney />
    </>
  );
}
