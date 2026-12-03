// import Companies from "@/components/home/Companies";
import FlaskJourney from "@/components/home/FlaskJourney";
import HomeAboutHero from "@/components/home/HomeAboutHero";
import HomeCampaignSlider from "@/components/home/HomeCampaignSlider";
import HomeAchievements from "@/components/home/HomeAchievements";
import HomeClientReviews from "@/components/home/HomeClientReviews";
import HomeEventsInsights from "@/components/home/HomeEventsInsights";
import HomeWorkflowWheel from "@/components/home/HomeWorkflowWheel";
import LabIntro from "@/components/home/LabIntro";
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
  // While a campaign asks for it (Christmas), the opening animation plays in
  // its festive look. Decided here, so it is in the hourly-rebuilt HTML.
  const introTheme = stripCampaigns.find((campaign) => campaign.intro)?.intro;

  return (
    <>
      <LabIntro theme={introTheme} />
      <main>
        <BreadcrumbJsonLd path="/" />
        <OrganizationJsonLd />
        <HomeCampaignSlider initialSlides={stripCampaigns} initialToday={today} />
        {/* `flask`: each section's landing spot for the sample that travels
            down the page (FlaskJourney). */}
        <HomeAboutHero flask />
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
