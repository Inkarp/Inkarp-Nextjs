import { brandProductsHref } from "@/lib/productListHref";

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
// be several models, so it has no link. Its photo is one model of that kind
// from our own product pages (31 Dec 2026): the balance and microscope as on
// the stall's printed posters. Being products open on Being's own site
// (beinglab.co.in, DZF-6053 page checked 15 Dec 2026). `logo: true` marks a
// brand logo standing in for a photo (none now; the stall shows those last);
// no `image` shows a lab icon.

const IMG = "/assets/images/productImages";
const POSTER = "/assets/images/events/pharmalab-2027";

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
      image: `${IMG}/Mettler/analytical-balance-ms205du.jpg`,
    },
    {
      brand: "Mettler Toledo",
      name: "pH Meter",
      image: `${IMG}/Mettler/ph-meter-fp20-bio-kit.jpg`,
    },
    {
      brand: "Being",
      name: "Vacuum Oven DZF-6053",
      // The photo Being's own DZF-6053 page uses (29 Dec 2026).
      image: "/assets/images/events/pmec-2026-being-vacuum-oven.webp",
      href: "https://beinglab.co.in/products/laboratory-ovens/vaccum-oven-led-display/dzf-6053",
    },
    {
      brand: "Buchi",
      name: "Freeze Dryer",
      image: `${IMG}/Buchi/L-250.webp`,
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
      image: `${IMG}/Zeiss/axiolab-5_2.webp`,
    },
    // "USB" is Inkarp's own ultrasonic bath: two models, so it opens the brand.
    {
      brand: "Inkarp",
      name: "USB Ultrasonic Bath",
      image: `${IMG}/inkarp/ultrasonic-bath.png`,
      href: brandProductsHref("inkarp-usb"),
    },
    {
      brand: "Heidolph",
      name: "Hei-VAP Expert Control",
      image: `${IMG}/heidolph/hei-vap-expert-control-rotary-evaporator.webp`,
      href: "/products/hei-vap-expert-control-rotary-evaporator",
    },
    {
      brand: "Heidolph",
      name: "Magnetic Stirrer",
      image: `${IMG}/heidolph/hei-plate-mix-n-heat-expert.webp`,
    },
    {
      brand: "Heidolph",
      name: "Overhead Stirrer",
      image: `${IMG}/heidolph/hei-torque-expert-100-overhead-stirrer.webp`,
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
    // FL-2 is one of the BWB Flash page's seven models.
    {
      brand: "BWB",
      name: "Flame Photometer FL2",
      image: `${IMG}/BWB/bwb-flash-flame-photometer.webp`,
      href: "/products/bwb-flash-flame-photometer",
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
  // The posters printed for the stall's walls (the team's artwork, 29 Dec
  // 2026), in their own numbering; the last is the wall of brand logos.
  // `alt` says what is on each one; `brands` link to our products.
  posters: [
    {
      src: `${POSTER}/poster-01.webp`,
      alt: "Radleys Mya 4 reaction station, Heidolph rotary evaporator and Rotzmeier safety containers",
      brands: [
        { name: "Radleys", href: brandProductsHref("radleys") },
        { name: "Heidolph", href: brandProductsHref("heidolph") },
        { name: "Rotzmeier", href: brandProductsHref("rotzmeier") },
      ],
    },
    {
      src: `${POSTER}/poster-02.webp`,
      alt: "Mettler Toledo pH meter and semi-micro balance, Waters liquid chromatography and Sartorius water purification",
      brands: [
        { name: "Mettler Toledo", href: brandProductsHref("mettler-toledo") },
        { name: "Waters", href: brandProductsHref("waters") },
        { name: "Sartorius", href: brandProductsHref("sartorius") },
      ],
    },
    {
      src: `${POSTER}/poster-03.webp`,
      alt: "Chemspeed crystallization screening, Hitachi thermal analysis and ThalesNano continuous flow chemistry",
      brands: [
        { name: "Chemspeed", href: brandProductsHref("chemspeed") },
        { name: "Hitachi", href: brandProductsHref("hitachi") },
        { name: "ThalesNano", href: brandProductsHref("thalesnano") },
      ],
    },
    {
      src: `${POSTER}/poster-04.webp`,
      alt: "Labstation i inert gas glovebox workstation and Bruker FTIR instruments",
      brands: [
        { name: "Labstation i", href: brandProductsHref("labstation-i") },
        { name: "Bruker", href: brandProductsHref("bruker") },
      ],
    },
    {
      src: `${POSTER}/poster-05.webp`,
      alt: "Being drying oven, ultra-low freezer and biosafety cabinet, Kubota refrigerated centrifuge and Sonics ultrasonic processor",
      brands: [
        { name: "Being", href: "https://beinglab.co.in" },
        { name: "Kubota", href: brandProductsHref("kubota") },
        { name: "Sonics", href: brandProductsHref("sonics-and-materials") },
      ],
    },
    {
      src: `${POSTER}/poster-06.webp`,
      alt: "JeioTech auto-desiccator, Bandelin ultrasonic baths and Zeiss optical microscopes",
      brands: [
        { name: "JeioTech", href: brandProductsHref("jeiotech") },
        { name: "Bandelin", href: brandProductsHref("bandelin") },
        { name: "Zeiss", href: brandProductsHref("zeiss") },
      ],
    },
    {
      src: `${POSTER}/poster-07.webp`,
      alt: "GEA PandaSMART high pressure homogenizer and Dara-Lyo pilot-scale freeze dryers",
      brands: [
        { name: "GEA", href: brandProductsHref("gea") },
        { name: "Dara-Lyo", href: brandProductsHref("dara-lyo") },
      ],
    },
    {
      src: `${POSTER}/poster-08.webp`,
      alt: "Implen NanoPhotometer, BWB Flash FL2 flame photometer and Nanosurf DriveAFM",
      brands: [
        { name: "Implen", href: brandProductsHref("implen") },
        { name: "BWB", href: brandProductsHref("bwb-technologies") },
        { name: "Nanosurf", href: brandProductsHref("nanosurf") },
      ],
    },
    {
      src: `${POSTER}/poster-09.webp`,
      alt: "RotaChrom CPC Modeler, ECOM preparative purification and pump, and Nanalysis 100 benchtop NMR",
      brands: [
        { name: "RotaChrom", href: brandProductsHref("rotachrom") },
        { name: "ECOM", href: brandProductsHref("ecom") },
        { name: "Nanalysis", href: brandProductsHref("nanalysis") },
      ],
    },
    {
      src: `${POSTER}/poster-10.webp`,
      alt: "Connecting laboratories with leading global technologies: the logos of Inkarp's brands",
      brands: [{ name: "All our principals", href: "/#principals" }],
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
