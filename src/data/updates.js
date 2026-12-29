import { getRecentPosts } from "./blogs";
import { webinars } from "./webinars";
import { catalystCards, getCatalystPath } from "./catalystCue";
import { currentExpo, expoStatus } from "./expoShows";

const DAY = 86400000;
// A blog post counts as news for this long.
const BLOG_NEWS_DAYS = 120;

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function calendarDayNumber(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return Date.UTC(year, month - 1, day) / DAY;
}

const inDays = (days) => (days === 1 ? "Tomorrow" : `In ${days} days`);

// A webinar's next session: its date, and that session's day and time as the
// webinars page words them ("January 12 | 09:30 PM IST"; more than one
// session is separated by " / ", in date order).
function nextSession(webinar, todayKey) {
  const dates = [...(webinar.dates ?? [webinar.date])].filter(Boolean).sort();
  const index = dates.findIndex((date) => date >= todayKey);
  if (index < 0) return null;
  const sessions = String(webinar.date1 ?? "").split(" / ");
  const when = sessions.length === dates.length ? sessions[index] : sessions[0];
  return { date: dates[index], when: when.replace(" | ", " · ") };
}

/**
 * The header's "What's new" list, mainly webinars (the team's wish, 29 Dec
 * 2026): every webinar still to come first, soonest first, then the show we
 * are exhibiting at, the latest CATALYSTCue issue and the latest blog post
 * while it is recent. Everything comes from its own page's data, so the list
 * keeps itself up to date.
 */
export function getPulseUpdates({ webinarLimit = 6, now = new Date() } = {}) {
  const todayKey = toDateKey(now);
  const today = calendarDayNumber(todayKey);

  const webinarItems = webinars
    .map((webinar) => ({ webinar, session: nextSession(webinar, todayKey) }))
    .filter(({ session }) => session)
    .sort((a, b) => a.session.date.localeCompare(b.session.date))
    .slice(0, webinarLimit)
    .map(({ webinar, session }) => {
      const days = calendarDayNumber(session.date) - today;
      return {
        id: `webinar-${webinar.id}-${session.date}`,
        type: "webinar",
        title: webinar.title,
        detail: session.when,
        href: "/webinars",
        status: days === 0 ? "live" : "upcoming",
        statusLabel: days === 0 ? "Today" : inDays(days),
      };
    });

  const show = currentExpo(now.getTime());
  const standing = expoStatus(show, now.getTime());
  const showItems =
    standing.state === "past"
      ? []
      : [
          {
            id: `event-${show.id}`,
            type: "event",
            title: `${show.name}, ${show.city}`,
            detail: `${show.dateLabel} · Stall ${show.stall}`,
            href: "/events",
            status: standing.state === "live" ? "live" : "upcoming",
            statusLabel: standing.state === "live" ? "On now" : inDays(standing.days),
          },
        ];

  const magazineItems = [...catalystCards]
    .sort((a, b) => b.id - a.id)
    .slice(0, 1)
    .map((card) => ({
      id: `magazine-${card.slug}`,
      type: "magazine",
      title: card.title,
      detail: card.Date,
      href: getCatalystPath(card),
    }));

  const blogItems = getRecentPosts(null, 1)
    .filter((post) => today - calendarDayNumber(post.date) <= BLOG_NEWS_DAYS)
    .map((post) => ({
      id: `blog-${post.slug}`,
      type: "blog",
      title: post.title,
      detail: "New on the blog",
      href: `/blogs/${post.slug}`,
    }));

  return [...webinarItems, ...showItems, ...magazineItems, ...blogItems];
}
