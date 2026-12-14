// Shared by the root layout (server) and LabIntro (client), so it lives in a
// plain module: constants exported from a "use client" file reach server
// components as client references, not as their values.
export const LAB_INTRO_STORAGE_KEY = "inkarp-lab-intro";

// Set once the homepage hero's entrance (HeroEntrance.module.css) has played
// this session, with or without the strip's opening.
export const HERO_ENTRANCE_STORAGE_KEY = "inkarp-hero-in";

const HERO_STILL = (scope) =>
  ["", "::before", "::after"].map((pseudo) => `${scope}[data-hero-in]${pseudo}`).join(",") + "{animation:none!important}";

// Runs from <head> while the HTML is parsed, before first paint, so a visitor
// who has already seen the intro this session never gets a flash of it: the
// intro is hidden and the homepage strip starts normal, not stretched
// (StripCurtain), and the hero is simply there. The hero's entrance goes with
// the strip's opening: if only the entrance was seen (the strip did not open
// then), it stays off unless the strip opens now.
export const LAB_INTRO_SEEN_SCRIPT = `try{var c="";if(sessionStorage.getItem("${LAB_INTRO_STORAGE_KEY}"))c="[data-lab-intro]{display:none!important}[data-strip-opening]{animation:none!important}${HERO_STILL("")}";else if(sessionStorage.getItem("${HERO_ENTRANCE_STORAGE_KEY}"))c="${HERO_STILL("main:not(:has([data-strip-curtain])) ")}";if(c){var s=document.createElement("style");s.textContent=c;document.head.appendChild(s)}}catch(e){}`;
