// The expos Inkarp is exhibiting at in January 2027, as the team sent them
// (15 Dec 2026). Both stalls are shell stalls, so there is no stall render.
//
// The events page leads with one show at a time, never both in one section
// (the team's wish): Pharmalab Chem Expo first, as the shell stall
// (`layout: "stall"`, ExpoShellStall). Once its last day is over, the page
// moves on to Asia Labex by itself, as the departure board (`layout:
// "board"`, ExpoBoard): see currentExpo below, the events page (ExpoTop) and
// the register pill (./eventRegistration.js). Asia Labex can be checked
// before then at /events-preview/expo-board.
//
// `display` is what is on show at the stall, in the order the team listed it.
// `href` only where the item is clearly one product with a page: a list entry
// that names a brand and a kind (a Mettler balance, a Zeiss microscope) could
// be several models, so it has no link. Being products open on Being's own
// site (beinglab.co.in, DZF-6053 page checked 15 Dec 2026). `logo` marks a
// brand logo standing in for a product photo; no `image` shows a lab icon.

const IMG = "/assets/images/productImages";
const LOGO = "/assets/images/PrincipalLogos";

export const pharmalabChemExpo = {
  id: "pharmalab-chem-expo-2027",
  name: "Pharmalab Chem Expo",
  city: "Vizag",
  dateLabel: "6 – 8 January 2027",
  shortDates: "06–08 JAN",
  startsOn: "2027-01-06",
  endsOn: "2027-01-08",
  venue: "Visakha Pharma City, Parwada, Vizag",
  hall: null,
  stall: "D-04",
  layout: "stall",
  // The show's capsule logo, cut from the organiser's banner on the
  // registration page (15 Dec 2026), its corners made transparent.
  logo: { src: "/assets/images/events/pharmalab-chem-expo-logo.webp", width: 720, height: 239 },
  registrationUrl: "https://exporegistration.in/pharmalabchemexpo-visitor.aspx",
  // Parawada, for the map pin.
  coords: { lat: 17.63, lon: 83.07 },
  display: [
    {
      brand: "Sartorius",
      name: "Arium Pro",
      image: `${IMG}/Sotorius/arium-pro-lab-water-purification-system.png`,
      href: "/products/arium-pro-lab-water-purification-system",
    },
    {
      brand: "Mettler Toledo",
      name: "4 or 5 Digit Balance",
      image: `${LOGO}/Metller.svg`,
      logo: true,
    },
    {
      brand: "Mettler Toledo",
      name: "pH Meter",
      image: `${LOGO}/Metller.svg`,
      logo: true,
    },
    {
      brand: "Being",
      name: "Vacuum Oven DZF-6053",
      image: `${LOGO}/Being.svg`,
      logo: true,
      href: "https://beinglab.co.in/products/laboratory-ovens/vaccum-oven-led-display/dzf-6053",
    },
    {
      brand: "Buchi",
      name: "Freeze Dryer",
      image: `${LOGO}/BUCHI.svg`,
      logo: true,
    },
    {
      brand: "Sonics",
      name: "VCX 130",
      image: `${IMG}/Sonics/vcx-130-ultrasonic-probe-sonicator.webp`,
      href: "/products/vcx-130-ultrasonic-probe-sonicator",
    },
    {
      brand: "Zeiss",
      name: "Microscope",
      image: `${LOGO}/zeiss-logo.svg`,
      logo: true,
    },
    { brand: "Inkarp", name: "USB" },
    {
      brand: "Heidolph",
      name: "Hei-VAP Expert Control",
      image: `${IMG}/heidolph/hei-vap-expert-control-rotary-evaporator.webp`,
      href: "/products/hei-vap-expert-control-rotary-evaporator",
    },
    {
      brand: "Heidolph",
      name: "Magnetic Stirrer",
      image: `${LOGO}/Heidolph.svg`,
      logo: true,
    },
    {
      brand: "Heidolph",
      name: "Overhead Stirrer",
      image: `${LOGO}/Heidolph.svg`,
      logo: true,
    },
    // "Mini Pro" is a version on the Reactor-Ready Mini page.
    {
      brand: "Radleys",
      name: "Mini Pro",
      image: `${IMG}/radleys/E4-Reactor-Ready-Mini.webp`,
      href: "/products/reactor-ready-mini-lab-reactor",
    },
    {
      brand: "Implen",
      name: "NanoPhotometer NP80 Touch",
      image: `${IMG}/Implen/nanophotometer-np80.jpg`,
      href: "/products/nanophotometer-np80",
    },
    {
      brand: "BWB",
      name: "Flame Photometer FL2",
      image: `${LOGO}/BWB.png`,
      logo: true,
    },
    {
      brand: "Bruker",
      name: "ALPHA II",
      image: `${IMG}/Bruker/banner-alpha.png`,
      href: "/products/alpha-ii-compact-ft-ir-spectrometer",
    },
    {
      brand: "Advion Interchim",
      name: "puriFlash XS 530",
      image: `${IMG}/Advion/puriflash-xs-platform.jpg`,
      href: "/products/puriflash-xs-530",
    },
    // 25ZI is the order number of the 25 litre barrel on the Safety Barrels page.
    {
      brand: "Rotzmeier",
      name: "25ZI Can",
      image: `${IMG}/Rotzemeir/banner_safetybarrels.jpg`,
      href: "/products/safety-barrels-for-in-plant-use",
    },
  ],
};

// Shown on the events page once Pharmalab Chem Expo is over (see above).
export const asiaLabex = {
  id: "asia-labex-2027",
  name: "Asia Labex",
  city: "Gandhinagar",
  dateLabel: "21 – 23 January 2027",
  shortDates: "21–23 JAN",
  startsOn: "2027-01-21",
  endsOn: "2027-01-23",
  venue: "Helipad Exhibition Centre, Gandhinagar",
  hall: "Hall 1",
  stall: "E-99",
  layout: "board",
  registrationUrl: "https://asialabex.com/visitorregistration/",
  coords: { lat: 23.22, lon: 72.65 },
  // The display list for this show has not been sent yet; the board shows
  // no instruments until it is added here.
  display: [],
};

// In date order: the order the events page shows them in.
export const expoShows = [pharmalabChemExpo, asiaLabex];

const DAY = 86400000;

// Where a show stands on a day, in IST: { state: "upcoming", days } before
// day one, "live" while it is on, "past" after its last day.
// The end of a show's last day, in IST (no closing hours were given).
export const expoEndsAt = (show) => Date.parse(`${show.endsOn}T23:59:59+05:30`);

export function expoStatus(show, now = Date.now()) {
  const start = Date.parse(`${show.startsOn}T00:00:00+05:30`);
  const end = expoEndsAt(show);
  if (now < start)
    return { state: "upcoming", days: Math.ceil((start - now) / DAY) };
  return now <= end ? { state: "live" } : { state: "past" };
}

export function expoStatusLabel(status) {
  if (!status) return "";
  if (status.state === "live") return "On now";
  if (status.state === "past") return "Completed";
  return status.days === 1 ? "Tomorrow" : `In ${status.days} days`;
}

// The show the events page leads with: the first that has not ended. After
// the last one has ended it stays, marked completed, until the next show is
// added here.
export function currentExpo(now = Date.now()) {
  return expoShows.find((show) => now <= expoEndsAt(show)) ?? expoShows[expoShows.length - 1];
}
