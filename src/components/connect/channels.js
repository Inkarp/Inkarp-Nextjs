import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiGlobe } from "react-icons/fi";
import { siteConfig } from "@/data/siteConfig";

// Inkarp's X (Twitter) profile, e.g. "https://x.com/<handle>". Kept here, not in
// siteConfig.socials, because the footer and header are built for exactly four
// socials. While it is empty the channel is simply not shown.
const X_PROFILE_URL = "https://x.com/inkarpindia";

// Inkarp's channels for the diary QR page (/follow), from siteConfig so a
// corrected link there changes this page too. Handles are read from the links.
const { socials, contact } = siteConfig;

function handleFrom(url, fallback) {
  try {
    const path = new URL(url).pathname.replace(/\/+$/, "");
    const last = path.split("/").filter(Boolean).pop() ?? "";
    return last ? (last.startsWith("@") ? last : `@${last}`) : fallback;
  } catch {
    return fallback;
  }
}

export const SOCIAL_CHANNELS = [
  {
    key: "linkedin",
    name: "LinkedIn",
    action: "Follow",
    href: socials.linkedin,
    handle: handleFrom(socials.linkedin, "Inkarp"),
    color: "#0A66C2",
    Icon: FaLinkedinIn,
  },
  {
    key: "youtube",
    name: "YouTube",
    action: "Subscribe",
    href: socials.youtube,
    handle: handleFrom(socials.youtube, "Inkarp"),
    color: "#FF0000",
    Icon: FaYoutube,
  },
  {
    key: "instagram",
    name: "Instagram",
    action: "Follow",
    href: socials.instagram,
    handle: handleFrom(socials.instagram, "Inkarp"),
    color: "#DD2A7B",
    Icon: FaInstagram,
  },
  {
    key: "facebook",
    name: "Facebook",
    action: "Follow",
    href: socials.facebook,
    handle: handleFrom(socials.facebook, "Inkarp"),
    color: "#1877F2",
    Icon: FaFacebookF,
  },
  {
    key: "x",
    name: "X (Twitter)",
    // Shown instead of the name where "X (Twitter)" does not fit.
    alias: "Twitter",
    action: "Follow",
    href: X_PROFILE_URL,
    handle: handleFrom(X_PROFILE_URL, "Inkarp"),
    color: "#0F1419",
    Icon: FaXTwitter,
  },
].filter((channel) => channel.href);

const phoneDigits = contact.phone.replace(/\D/g, "");

export const WHATSAPP = {
  label: "Chat with us on WhatsApp",
  href: `https://wa.me/${phoneDigits}?text=${encodeURIComponent("Hi Inkarp, I found you through the Inkarp diary.")}`,
  Icon: FaWhatsapp,
};

export const WEBSITE = { label: "inkarp.co.in", href: "https://inkarp.co.in" };
// The website's home page, opened in the same tab ("Visit our website").
export const HOME = { name: "Website", label: "Visit our website", href: "/", color: "#BE0010", Icon: FiGlobe };
export const EMAIL = { label: contact.email, href: `mailto:${contact.email}` };
// Head office: opens Inkarp's Google Business Profile (same link as the
// footer's "See us on Google").
export const HQ = { label: "Hyderabad", href: siteConfig.googleBusinessUrl };

export const LOGO = siteConfig.company.originalLogo;
