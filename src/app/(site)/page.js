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
import { BreadcrumbJsonLd } from "@/components/common/PageBreadcrumbs";
import { getStripCampaigns, todayInIndia } from "@/data/campaigns";
import { buildPageMetadata } from "@/data/pageSeo";

export const metadata = buildPageMetadata("/");

// Re-render the homepage at most hourly so the campaign strip for today (IST)
// is already in the HTML rather than appearing after load.
export const revalidate = 3600;

export default function Home() {
  const today = todayInIndia();
  const stripCampaigns = getStripCampaigns(today);

  return (
    <>
      <main>
        <BreadcrumbJsonLd path="/" />
        <OrganizationJsonLd />
        {/* The strip is its own curtain: on the first visit it opens
            stretched from under the header to the bottom of the screen, then
            shrinks into the strip; the candy-cane tab pulls it down again. */}
        <HomeCurtainStage>
          <HomeCampaignSlider curtain initialSlides={stripCampaigns} initialToday={today} />
        </HomeCurtainStage>
        {/* `flask`: each section's landing spot for the sample that travels
            down the page (FlaskJourney). `entrance`: the hero builds itself
            up as the strip's opening finishes (HeroEntrance.module.css). */}
        <HomeAboutHero entrance flask />
        <HomeWorkflowWheel flask />
        <HomeAchievements flask />
        {/* <Companies /> */}
        <Principles flask />
        <HomeEventsInsights flask />
        <HomeClientReviews flask />
      </main>
      <FlaskJourney />
    </>
  );
}
