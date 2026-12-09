// The theatre curtain hangs from the top edge of the homepage campaign strip
// (HomeCurtainStage, Curtain.module.css) and reaches down to the bottom of the
// screen, so it needs to know where that edge is on screen: `--curtain-st`.
// Above the screen (page scrolled) it is negative, so the curtain still ends
// at the bottom of the screen.

// Runs inline while the HTML is parsed, as the stage's first child, so the
// curtain (rendered after it) has the right height from its first paint.
export const CURTAIN_TOP_SCRIPT = `try{var w=document.currentScript.parentElement,s=document.createElement("style");s.textContent=":root{--curtain-st:"+Math.round(w.getBoundingClientRect().top)+"px}";document.head.appendChild(s)}catch(e){}`;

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
