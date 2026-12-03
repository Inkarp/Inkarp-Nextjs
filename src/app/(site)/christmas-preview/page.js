import FlaskJourney from "@/components/home/FlaskJourney";
import HomeAboutHero from "@/components/home/HomeAboutHero";
import HomeAchievements from "@/components/home/HomeAchievements";
import HomeCampaignSlider from "@/components/home/HomeCampaignSlider";
import HomeClientReviews from "@/components/home/HomeClientReviews";
import HomeEventsInsights from "@/components/home/HomeEventsInsights";
import HomeWorkflowWheel from "@/components/home/HomeWorkflowWheel";
import LabIntro from "@/components/home/LabIntro";
import Principles from "@/components/home/Principles";
import SantaHeroScene from "@/components/home/SantaHeroScene";
import { getStripCampaigns, todayInIndia } from "@/data/campaigns";

// Christmas homepage idea for the manager: the real homepage with a Christmas
// opening animation (Dr. Dexter's greetings), and Dexter in a Santa hat
// greeting visitors from the hero video and zooming in on scroll.
// The live homepage is unchanged. Not indexed, not in the sitemap.
export const metadata = {
  title: "Christmas homepage preview | Inkarp",
  robots: { index: false, follow: false },
};

export const revalidate = 3600;

export default function ChristmasPreviewPage() {
  const today = todayInIndia();

  return (
    <>
      {/* The opening animation in its Christmas look, once per session. */}
      <LabIntro path="/christmas-preview" theme="christmas" />
      <main>
        <HomeCampaignSlider initialSlides={getStripCampaigns(today)} initialToday={today} />
        <SantaHeroScene hero={<HomeAboutHero flask />}>
          <HomeWorkflowWheel flask />
          <HomeAchievements flask />
          <Principles flask />
          <HomeEventsInsights flask />
          <HomeClientReviews flask />
        </SantaHeroScene>
      </main>
      <FlaskJourney />
    </>
  );
}
