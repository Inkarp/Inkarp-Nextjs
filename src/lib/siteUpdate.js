// Brings pages that were open before a deploy onto the new version, so nobody
// has to refresh. A newly opened page is always the newest already.
//
// Each build carries its own version (next.config.mjs) and asks the server for
// the version it runs (/api/version). Once they differ, this page:
// - reloads by itself when nobody is reading it: the tab is in the background,
//   the visitor has only just come back to it, or it was left alone for a while;
// - otherwise opens the next link the visitor clicks as a full page load, which
//   brings the new version without them noticing.
// It never reloads over something typed on the page, an open window, a video
// playing with sound, or a screen marked `data-keep-page`.

const SITE_VERSION = process.env.SITE_VERSION;

const TICK_MS = 30_000;
const CHECK_EVERY_MS = 2 * 60_000;
const CHECK_ON_RETURN_MS = 15_000;
const LEFT_ALONE_MS = 3 * 60_000;
// Later than this after coming back, the visitor is already reading.
const JUST_BACK_MS = 2000;
const TRIED_KEY = "inkarp-update-tried";

let newest = "";
let checkedAt = 0;
let activeAt = 0;
let typedOn = "";
// A file of this page is missing: a newer version is wanted straight away.
let broken = false;
// On the way to another page: a reload now would call the visitor back.
let leaving = false;
// Where the visitor last pressed: a drag that ends on a link is not a click.
let pressed = null;
const DRAG_PX = 10;

async function check(minimumGap) {
  if (newest || Date.now() - checkedAt < minimumGap) return;
  checkedAt = Date.now();
  try {
    const response = await fetch("/api/version", { cache: "no-store" });
    const { version } = response.ok ? await response.json() : {};
    if (version && version !== SITE_VERSION) newest = version;
  } catch {
    // Offline, or the server is restarting: the next check will tell.
  }
}

function isShown(element) {
  return element.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true;
}

function inUse() {
  return typedOn === window.location.pathname
    || Boolean(document.fullscreenElement)
    || Boolean(document.querySelector("[data-keep-page]"))
    || [...document.querySelectorAll('[role="dialog"], dialog[open], [data-popup-open]')].some(isShown)
    || [...document.querySelectorAll("video, audio")].some((media) => !media.paused && !media.muted);
}

// Once for each page and version: should the old page come back all the same
// (a copy kept on the way), it must not reload for ever.
function reload() {
  if (leaving) return;
  const attempt = `${newest} ${window.location.pathname}`;
  try {
    if (window.sessionStorage.getItem(TRIED_KEY) === attempt) return;
    window.sessionStorage.setItem(TRIED_KEY, attempt);
  } catch {
    return;
  }
  window.location.reload();
}

async function tick() {
  if (broken) return recoverFromOldVersion();
  await check(CHECK_EVERY_MS);
  if (newest && (document.hidden || Date.now() - activeAt > LEFT_ALONE_MS) && !inUse()) reload();
}

async function cameBack() {
  const since = Date.now();
  await check(CHECK_ON_RETURN_MS);
  if (newest && Date.now() - since < JUST_BACK_MS && !inUse()) reload();
}

/**
 * For when part of a page failed to load. The server keeps the files of the
 * version before the live one, not of older ones: for those pages the new
 * version is the cure.
 */
export async function recoverFromOldVersion() {
  if (!SITE_VERSION) return;
  broken = true;
  await check(0);
  if (newest && typedOn !== window.location.pathname) reload();
}

function openInFull(event) {
  if (!newest || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  // A press of the Enter key has no place (detail 0).
  if (event.detail && pressed && Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > DRAG_PX) return;
  const link = event.target.closest?.("a[href]");
  if (link?.contains(event.target.closest("button"))) return;
  if (!link || link.origin !== window.location.origin || link.hasAttribute("download") || !["", "_self"].includes(link.target)) return;
  // Not for a jump or a filter on this page, a file or an API address.
  if (link.pathname === window.location.pathname || /\.\w+$|^\/api\//.test(link.pathname)) return;
  event.preventDefault();
  leaving = true;
  window.__pageLoader?.leave(link.href, "push");
  window.location.assign(link.href);
}

/** Starts the watch. Runs once per page load, from src/instrumentation-client.js. */
export function watchForUpdates() {
  // `next dev` has no version: it updates the page by itself.
  if (!SITE_VERSION) return;
  checkedAt = activeAt = Date.now();

  const active = () => { activeAt = Date.now(); };
  for (const type of ["pointerdown", "pointermove", "keydown", "wheel", "touchmove", "scroll"]) {
    window.addEventListener(type, active, { passive: true });
  }
  window.addEventListener("pointerdown", ({ clientX, clientY }) => { pressed = { x: clientX, y: clientY }; }, true);
  window.addEventListener("input", () => { typedOn = window.location.pathname; }, true);
  window.addEventListener("click", openInFull, true);
  window.addEventListener("error", ({ target }) => {
    if ((target?.src || target?.href)?.includes?.("/_next/static/")) recoverFromOldVersion();
  }, true);

  document.addEventListener("visibilitychange", () => { if (!document.hidden) cameBack(); });
  window.addEventListener("pagehide", () => { leaving = true; });
  window.addEventListener("pageshow", (event) => {
    leaving = false;
    if (event.persisted) cameBack();
  });
  // A tab reopened by the browser, or reached with Back, can be a saved copy.
  if (performance.getEntriesByType("navigation")[0]?.type === "back_forward") {
    checkedAt = 0;
    cameBack();
  }
  window.setInterval(tick, TICK_MS);
}
