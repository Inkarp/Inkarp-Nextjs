import { expoShows, expoEndsAt } from "./expoShows";

// Registration for the show the events page leads with. While a show's
// registration is open and it has not ended, the events pages' floating pill
// invites visitors to register for it in place of the instrument finder
// (HomeSolutionFinder): Pharmalab Chem Expo until the end of 8 January 2027,
// then Asia Labex until the end of 23 January 2027, then the finder again.
// The shows, their links and dates are in ./expoShows.js. Kept apart from
// events.js so the site-wide finder does not load the whole events list.
//
// Until 15 Dec 2026 this file held PMEC India 2026; PMEC's own link and
// closing time now sit on `bannerEvent` in ./events.js.

// Every show with a registration link, in date order ({ name, url }).
export const registrations = expoShows
  .filter((show) => show.registrationUrl)
  .map((show) => ({ name: show.name, url: show.registrationUrl, endsAt: expoEndsAt(show) }));

// The show whose registration is open right now, or null.
export function openRegistration(now = Date.now()) {
  return registrations.find((item) => now <= item.endsAt) ?? null;
}
