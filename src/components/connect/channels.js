import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiGlobe } from "react-icons/fi";
import { siteConfig } from "@/data/siteConfig";

// Inkarp's X profile. Kept here, not in siteConfig.socials, because the footer
// and header are built for exactly four socials. Empty = the card is not shown.
const X_PROFILE_URL = "https://x.com/inkarpindia";

// Inkarp's channels for the diary QR page (/follow), from siteConfig so a
// corrected link there changes this page too. `color` is the brand colour (the
// icon, and the card's fill on hover); `fill` overrides the hover fill where a
// brand uses a gradient.
const { socials, contact } = siteConfig;

export const SOCIAL_CHANNELS = [
  { key: "linkedin", name: "LinkedIn", href: socials.linkedin, color: "#0A66C2", Icon: FaLinkedinIn },
  { key: "youtube", name: "YouTube", href: socials.youtube, color: "#FF0000", Icon: FaYoutube },
  {
    key: "instagram",
    name: "Instagram",
    href: socials.instagram,
    color: "#DD2A7B",
    fill: "linear-gradient(45deg, #F58529 0%, #DD2A7B 45%, #8134AF 75%, #515BD4 100%)",
    Icon: FaInstagram,
  },
  { key: "facebook", name: "Facebook", href: socials.facebook, color: "#1877F2", Icon: FaFacebookF },
  { key: "x", name: "X", href: X_PROFILE_URL, color: "#000000", Icon: FaXTwitter },
].filter((channel) => channel.href);

const phoneDigits = contact.phone.replace(/\D/g, "");

export const WHATSAPP = {
  label: "Chat with us on WhatsApp",
  href: `https://wa.me/${phoneDigits}?text=${encodeURIComponent("Hi Inkarp, I found you through the Inkarp diary.")}`,
  Icon: FaWhatsapp,
};

export const WEBSITE = { label: "inkarp.co.in", href: "https://inkarp.co.in" };
// The website's home page, opened in the same tab.
export const HOME = { name: "Website", label: "Visit our website", href: "/", color: "#BE0010", Icon: FiGlobe };
export const EMAIL = { label: contact.email, href: `mailto:${contact.email}` };
// Head office: opens Inkarp's Google Business Profile (same link as the
// footer's "See us on Google").
export const HQ = { label: "Hyderabad", href: siteConfig.googleBusinessUrl };

export const LOGO = siteConfig.company.originalLogo;
