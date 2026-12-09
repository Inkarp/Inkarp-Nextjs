// The theatre curtain hangs from the top edge of the homepage campaign strip
// (HomeCurtainStage, Curtain.module.css) and reaches down to the bottom of the
// screen, so it needs to know where that edge is on screen: `--curtain-st`.
// Above the screen (page scrolled) it is negative, so the curtain still ends
// at the bottom of the screen.

import { LAB_INTRO_STORAGE_KEY } from "./labIntroSession";

// Runs inline while the HTML is parsed, as the stage's first child, so the
// opening curtain (rendered after it) has the right height before any
// JavaScript bundle has loaded, however slow the connection. The streamed page
// may not be laid out yet at that point, so it keeps following the edge every
// frame (only writing when it moves) until the opening curtain is gone, or for
// 12s. Not at all once the intro has been seen this session (it stays hidden).
export const CURTAIN_TOP_SCRIPT = `try{if(!sessionStorage.getItem("${LAB_INTRO_STORAGE_KEY}")){var w=document.currentScript.parentElement,s=document.createElement("style"),t0=performance.now(),l,seen;document.head.appendChild(s);(function f(){var c=w.querySelector(":scope>[data-lab-intro]");if(c)seen=1;else if(seen)return;var t=Math.round(w.getBoundingClientRect().top);if(t!==l){l=t;s.textContent=":root{--curtain-st:"+t+"px}"}if(performance.now()-t0<12e3)requestAnimationFrame(f)})()}}catch(e){}`;

/**
 * The stage around `el` right now (the header may have resized and the page
 * scrolled since): its top edge on screen and its height, which is the strip's.
 */
export function measureStage(el) {
  const stage = el?.closest("[data-curtain-stage]");
  if (!stage) return null;
  return { top: Math.round(stage.getBoundingClientRect().top), height: stage.offsetHeight };
}

/** Hangs a curtain frame from its stage's edge as it is now; returns the measurement. */
export function setStageTop(frame) {
  const box = measureStage(frame);
  if (!box) return null;
  const value = `${box.top}px`;
  // Cheap to call every frame: it only writes when the edge has moved.
  if (frame.style.getPropertyValue("--curtain-st") !== value) frame.style.setProperty("--curtain-st", value);
  return box;
}
