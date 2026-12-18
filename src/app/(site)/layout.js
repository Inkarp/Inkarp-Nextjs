import DelayedWebinarNotice from "@/components/common/DelayedWebinarNotice";
import Footer from "@/components/common/Footer";
import FloatingChatbot from "@/components/common/FloatingChatbot";
import FloatingQuickActions from "@/components/common/FloatingQuickActions";
import Header from "@/components/common/Header";
// The "Need pricing? Request a quote" pill is switched off (14 Dec 2026): its
// link, /contact-us?interest=quote&product=<slug>, put 440 duplicate contact
// page addresses into the HTML of /products and every product page. To bring
// it back, restore this import and <PromoPopup /> below.
// import PromoPopup from "@/components/common/PromoPopup";
import ShortlistFloats from "@/components/common/ShortlistFloats";
import HomeSolutionFinder from "@/components/home/HomeSolutionFinder";

export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      <HomeSolutionFinder />
      <div className="relative w-[90%] mx-auto">{children}</div>
      <Footer />
      <ShortlistFloats />
      {/* <PromoPopup /> switched off 14 Dec 2026, see the note at the top */}
      <DelayedWebinarNotice />
      <FloatingChatbot />
      <FloatingQuickActions />
    </>
  );
}
