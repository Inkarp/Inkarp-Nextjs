import EventsPage from "@/components/events/EventsPage";
import PageBreadcrumbs from "@/components/common/PageBreadcrumbs";
import EventsPreviewBar from "@/components/events/expo/EventsPreviewBar";

// The events page as it was until 15 Dec 2026, kept complete for the team:
// PMEC India 2026's stage banner and its showcase (bannerEvent in
// src/data/events.js), then the events list. /events now leads with the
// January 2027 expos instead. Not linked anywhere, kept out of search and the
// sitemap.
export const metadata = {
  title: "Events preview: PMEC India 2026 | Inkarp",
  description: "The Inkarp events page as it was for PMEC India 2026.",
  robots: { index: false, follow: false },
};

export default function EventsPreviewPmec2026() {
  return (
    <>
      <EventsPreviewBar current="previous" note="The events page as it was for PMEC India 2026 (24 – 26 November 2026), until 15 December 2026." />
      <PageBreadcrumbs path="/events" />
      <EventsPage />
    </>
  );
}
