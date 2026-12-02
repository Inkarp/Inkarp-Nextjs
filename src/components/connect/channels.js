import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiGlobe, FiMail } from "react-icons/fi";
import { siteConfig } from "@/data/siteConfig";

// Inkarp's X (Twitter) profile, e.g. "https://x.com/<handle>". Kept here, not in
// siteConfig.socials, because the footer and header are built for exactly four
// socials. While it is empty the channel is simply not shown.
const X_PROFILE_URL = "https://x.com/inkarpindia";

// Inkarp's channels for the diary QR page, all from siteConfig so a corrected
// link changes every variation at once. Handles are read from the links.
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
    gradient: "linear-gradient(45deg, #F58529 0%, #DD2A7B 45%, #8134AF 75%, #515BD4 100%)",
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
    shortName: "X",
    // Shown instead of the name where "X (Twitter)" does not fit.
    alias: "Twitter",
    action: "Follow",
    href: X_PROFILE_URL,
    handle: handleFrom(X_PROFILE_URL, "Inkarp"),
    color: "#0F1419",
    // X's black disappears on a dark page: designs on dark use this instead.
    glow: "#E7E9EA",
    Icon: FaXTwitter,
  },
].filter((channel) => channel.href);

const phoneDigits = contact.phone.replace(/\D/g, "");

export const WHATSAPP = {
  name: "WhatsApp",
  label: "Chat with us on WhatsApp",
  href: `https://wa.me/${phoneDigits}?text=${encodeURIComponent("Hi Inkarp, I found you through the Inkarp diary.")}`,
  number: contact.phone,
  color: "#25D366",
  Icon: FaWhatsapp,
};

export const WEBSITE = { label: "inkarp.co.in", href: "https://inkarp.co.in", Icon: FiGlobe };
export const EMAIL = { label: contact.email, href: `mailto:${contact.email}`, Icon: FiMail };

export const LOGO = siteConfig.company.originalLogo;
