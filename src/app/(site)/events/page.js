import EventsPage from"@/components/events/EventsPage";
import ExpoTop from"@/components/events/expo/ExpoTop";
import PageBreadcrumbs, { BreadcrumbJsonLd } from"@/components/common/PageBreadcrumbs";
import { buildPageMetadata } from"@/data/pageSeo";
import { currentExpo } from"@/data/expoShows";

export const metadata = buildPageMetadata("/events");

// Made again at most every hour, so the page leads with the right expo
// (Pharmalab Chem Expo, then Asia Labex once it is over) without a deploy.
export const revalidate = 3600;

export default function Events() {
  return (
    <>
      <BreadcrumbJsonLd path="/events" />
      <PageBreadcrumbs path="/events" />
      <EventsPage top={<ExpoTop serverId={currentExpo().id} />} />
    </>
  );
}
