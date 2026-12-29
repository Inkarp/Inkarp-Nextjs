import { getWebinarSessionStarts, isWebinarToday, isWebinarUpcoming, webinars } from "@/data/webinars";

// How a webinar is shown: its brand and colours, its dates in Indian time and
// the drawing for its topic.

const DAY_MS = 86400000;
const IST_OFFSET_MS = 5.5 * 3600000;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Colours per brand. A new principal needs an entry here to get its own colours
// and filter button; `file` is its logo file name.
const BRANDS = [
  { key: "waters", label: "Waters", file: "waters", text: "#2563eb", tint: "#eff6ff", soft: "#f8fbff", border: "#bfdbfe" },
  { key: "bruker", label: "Bruker", file: "Bruker", text: "#0f766e", tint: "#f0fdfa", soft: "#fafffe", border: "#99f6e4" },
  { key: "nanosurf", label: "Nanosurf", file: "NanoSurf", text: "#6d28d9", tint: "#f5f3ff", soft: "#fdfcff", border: "#ddd6fe" },
  { key: "mettler", label: "Mettler Toledo", file: "Metller", logoSize: 1.75, text: "#15803d", tint: "#f0fdf4", soft: "#fbfffc", border: "#bbf7d0" },
  { key: "chemspeed", label: "Chemspeed", file: "Chemspeed", text: "#a16207", tint: "#fef9c3", soft: "#fffdf2", border: "#fde68a" },
];
const OTHER_BRAND = { key: "other", label: "Webinar", text: "#be0010", tint: "#fff1f2", soft: "#fffafa", border: "#fecdd3" };

// First match wins. A new webinar gets its drawing from its title; set `icon`
// on its entry in src/data/webinars.js to choose another one.
const ICON_RULES = [
  [/\bAFM\b/i, "afm"],
  [/DRIFTS|FT-?IR|infrared/i, "drifts"],
  [/vaccine|polysaccharide/i, "vaccine"],
  [/balance|weighing/i, "balance"],
  [/moisture/i, "moisture"],
  [/glycan/i, "glycan"],
  [/\bMALS\b|light scattering/i, "scatter"],
  [/\bAAV\b|viral vector|capsid/i, "capsid"],
  [/\bLNPs?\b|lipid nano/i, "lnp"],
  [/plasmid|oligo|\b[a-z]{0,2}RNA\b|\bDNA\b/i, "helix"],
  [/DMPK|pharmacokinetic/i, "dmpk"],
  [/automat|hands-off|robot|autonomous/i, "robot"],
  [/\bvials?\b|\bSPE\b/i, "vial"],
  [/audit|accreditation|\bCoA\b|root cause|compliance/i, "audit"],
  [/metabolomics|MS Quan|mass spec/i, "spectrum"],
];

const pad = (value) => String(value).padStart(2, "0");

export function istParts(date) {
  const ist = new Date(date.getTime() + IST_OFFSET_MS);
  const hours = ist.getUTCHours();
  return {
    day: ist.getUTCDate(),
    month: MONTHS[ist.getUTCMonth()],
    monthShort: MONTHS[ist.getUTCMonth()].slice(0, 3),
    year: ist.getUTCFullYear(),
    weekday: WEEKDAYS[ist.getUTCDay()],
    time: `${hours % 12 || 12}:${pad(ist.getUTCMinutes())} ${hours < 12 ? "AM" : "PM"}`,
    hasTime: !(hours === 23 && ist.getUTCMinutes() === 59),
  };
}

const VIEWS = webinars.map((webinar) => {
  const starts = getWebinarSessionStarts(webinar).sort((a, b) => a - b);
  return {
    webinar,
    id: webinar.id,
    title: webinar.title,
    description: webinar.description,
    logo: webinar.img,
    brand: BRANDS.find((brand) => webinar.img?.includes(`/${brand.file}.`)) ?? OTHER_BRAND,
    icon: webinar.icon ?? ICON_RULES.find(([rule]) => rule.test(webinar.title))?.[1] ?? "chromatogram",
    starts,
  };
});

/** Every webinar as it stands at `now` (ms): upcoming soonest first, past newest first. */
export function getWebinarLists(now) {
  const at = new Date(now);
  const today = Math.floor((now + IST_OFFSET_MS) / DAY_MS);
  const items = VIEWS.filter((view) => view.starts.length).map((view) => {
    const upcoming = isWebinarUpcoming(view.webinar, at);
    const start = (upcoming ? view.starts.find((date) => date > at) : null) ?? view.starts[view.starts.length - 1];
    return {
      ...view,
      upcoming,
      today: isWebinarToday(view.webinar, at),
      start,
      when: istParts(start),
      // Every session to show: those still to come, or all of them once it is past.
      sessions: (upcoming ? view.starts.filter((date) => date > at) : view.starts).map(istParts),
      daysLeft: Math.floor((start.getTime() + IST_OFFSET_MS) / DAY_MS) - today,
    };
  });

  return {
    upcoming: items.filter((item) => item.upcoming).sort((a, b) => a.start - b.start),
    past: items.filter((item) => !item.upcoming).sort((a, b) => b.start - a.start),
  };
}

export function brandCounts(items) {
  return BRANDS.map((brand) => ({ ...brand, logo: items.find((item) => item.brand.key === brand.key)?.logo, count: items.filter((item) => item.brand.key === brand.key).length }))
    .filter((brand) => brand.count > 0);
}

/** [{ label: "January 2027", items }] in the order the items come. */
export function groupByMonth(items) {
  const groups = [];
  items.forEach((item) => {
    const label = `${item.when.month} ${item.when.year}`;
    const last = groups[groups.length - 1];
    if (last?.label === label) last.items.push(item);
    else groups.push({ label, items: [item] });
  });
  return groups;
}

export function daysLeftLabel(item) {
  if (item.today) return "Today";
  if (item.daysLeft === 1) return "Tomorrow";
  return `${item.daysLeft} days left`;
}

/** CSS variables for a brand: its colours, and a larger logo where the artwork is small in its frame. */
export function brandStyle(brand) {
  return { "--w-accent": brand.text, "--w-tint": brand.tint, "--w-soft": brand.soft, "--w-line": brand.border, "--w-logo": brand.logoSize ?? 1 };
}

/** Google Calendar entry, one hour long as on the old website. */
export function calendarUrl(item) {
  const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const start = item.start.getTime();
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: item.title,
    dates: `${stamp(start)}/${stamp(start + 3600000)}`,
    details: `${item.description}\n\nhttps://inkarp.co.in/webinars`,
    location: "Online webinar",
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function countdownTo(date, now) {
  const seconds = Math.max(0, Math.floor((date.getTime() - now) / 1000));
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}
