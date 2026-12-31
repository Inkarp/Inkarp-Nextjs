import localFont from "next/font/local";
import { GoogleTagManagerHead, GoogleTagManagerNoScript } from "@/components/common/GoogleTagManager";
import OrganizationSchema from "@/components/common/OrganizationSchema";
import PageLoader from "@/components/common/PageLoader";
import PageLoaderSignal from "@/components/common/PageLoaderSignal";
import { PAGE_LOADER_SCRIPT } from "@/components/common/pageLoaderScript";
import ScrollAnimations from "@/components/common/ScrollAnimations";
import TrackingCapture from "@/components/common/TrackingCapture";
import { LAB_INTRO_SEEN_SCRIPT } from "@/components/home/labIntroSession";
import { SITE_AUTHOR, SITE_PUBLISHER, SITE_URL } from "@/data/pageSeo";
import "./globals.css";

// Self-hosted rather than next/font/google: that helper downloads the font from
// fonts.gstatic.com during the build, so any build host without reliable access
// to Google Fonts fails with "Error while requesting resource" / module-not-found.
// These are the official Roboto v51 variable woff2 subsets committed to the repo,
// so the build has no network dependency.
const roboto = localFont({
  variable: "--font-roboto",
  display: "swap",
  src: [
    {
      path: "../../public/fonts/roboto/roboto-latin.woff2",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "../../public/fonts/roboto/roboto-latin-ext.woff2",
      style: "normal",
      weight: "100 900",
    },
  ],
});

// Headings: Archivo, self-hosted for the same reason. The official Google Fonts
// variable woff2 (v25, Latin subset, includes ™ ® and curly quotes) with both
// axes: weight 100–900 and width 62–125%, so headings can use a true
// semi-condensed cut. Licence: public/fonts/archivo/OFL.txt (SIL OFL 1.1).
const archivo = localFont({
  variable: "--font-archivo",
  display: "swap",
  src: [
    {
      path: "../../public/fonts/archivo/archivo-latin.woff2",
      style: "normal",
      weight: "100 900",
    },
  ],
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Best Laboratory Equipment Supplier in India - Inkarp Instruments Pvt Ltd",
  description:
    "Inkarp Instruments Pvt Ltd is a laboratory equipment supplier in India.",
  authors: [{ name: SITE_AUTHOR, url: SITE_URL }],
  creator: SITE_AUTHOR,
  publisher: SITE_PUBLISHER,
  // No site-wide canonical (removed 18 Dec 2026): every real page sets its own,
  // and a default of "/" put the home page's address on "not found" and
  // noindex pages.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    // The page loader's script sets a flag on <html> before React starts.
    <html
      lang="en"
      className={`${roboto.variable} ${archivo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Brings the page loader up before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: PAGE_LOADER_SCRIPT }} />
        {/* Hides the homepage intro before first paint once it has played this session. */}
        <script dangerouslySetInnerHTML={{ __html: LAB_INTRO_SEEN_SCRIPT }} />
        <GoogleTagManagerHead />
        {/* The company schema, once for every page. */}
        <OrganizationSchema />
      </head>
      <body
        className="min-h-full flex flex-col bg-parchment text-ink"
        suppressHydrationWarning
      >
        <GoogleTagManagerNoScript />
        <PageLoader />
        <PageLoaderSignal />
        <ScrollAnimations />
        <TrackingCapture />
        {children}
        {/* Tells the page loader that all of the page has arrived. */}
        <span data-page-end="" hidden />
      </body>
    </html>
  );
}
