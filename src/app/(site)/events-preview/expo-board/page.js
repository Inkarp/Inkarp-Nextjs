import EventsPage from "@/components/events/EventsPage";
import PageBreadcrumbs from "@/components/common/PageBreadcrumbs";
import EventsPreviewBar from "@/components/events/expo/EventsPreviewBar";
import ExpoBoard from "@/components/events/expo/ExpoBoard";
import { asiaLabex } from "@/data/expoShows";

// Asia Labex's departure board, ready ahead of time: /events moves on to it by
// itself once Pharmalab Chem Expo is over (the end of 8 January 2027). This
// page shows it before then. Not linked anywhere, kept out of search and the
// sitemap.
export const metadata = {
  title: "Events preview: Asia Labex | Inkarp",
  description: "Preview of the Inkarp events page for Asia Labex 2027.",
  robots: { index: false, follow: false },
};

export default function EventsPreviewExpoBoard() {
  return (
    <>
      <EventsPreviewBar current="next" note="Goes live on /events by itself after Pharmalab Chem Expo, from 9 January 2027. The instruments belt appears once the Asia Labex display list is added." />
      <PageBreadcrumbs path="/events" />
      <EventsPage top={<ExpoBoard show={asiaLabex} />} />
    </>
  );
}
