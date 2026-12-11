// The homepage campaign strip stretches from its top edge down to the bottom
// of the screen (StripCurtain, Curtain.module.css), so it needs to know where
// that edge is on screen: `--curtain-st`. Above the screen (page scrolled) it
// is negative, so the strip still ends at the bottom of the screen.

import { LAB_INTRO_STORAGE_KEY } from "./labIntroSession";

// Runs inline while the HTML is parsed, as the stage's first child, so the
// stretched strip (rendered after it) has the right height before any
// JavaScript bundle has loaded, however slow the connection. The streamed page
// may not be laid out yet at that point, so it keeps following the edge every
// frame (only writing when it moves) until the opening is over (the strip
// drops `data-strip-opening`), or for 12s. Not at all once the opening has
// been seen this session (the strip then starts normal).
export const CURTAIN_TOP_SCRIPT = `try{if(!sessionStorage.getItem("${LAB_INTRO_STORAGE_KEY}")){var w=document.currentScript.parentElement,s=document.createElement("style"),t0=performance.now(),l,seen;document.head.appendChild(s);(function f(){var c=w.querySelector("[data-strip-opening]");if(c)seen=1;else if(seen)return;var t=Math.round(w.getBoundingClientRect().top);if(t!==l){l=t;s.textContent=":root{--curtain-st:"+t+"px}"}if(performance.now()-t0<12e3)requestAnimationFrame(f)})()}}catch(e){}`;

/**
 * Hangs the strip from its top edge as it is now (the header may have resized
 * and the page scrolled since): writes `--curtain-st` on the strip and returns
 * its top on screen and its normal height.
 */
export function setStripTop(strip) {
  if (!strip) return null;
  const top = Math.round(strip.getBoundingClientRect().top);
  const value = `${top}px`;
  // Cheap to call every frame: it only writes when the edge has moved.
  if (strip.style.getPropertyValue("--curtain-st") !== value) strip.style.setProperty("--curtain-st", value);
  return { top, height: strip.offsetHeight };
}
