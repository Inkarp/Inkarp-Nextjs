import { useEffect, useState } from "react";

const KEYBOARD_PX = 120; // a browser's own bars coming and going move less than this
const CRAMPED_PX = 470; // below this there is no room for Dexter above the chat

/**
 * Keeps the open chat window inside the part of the screen the visitor can see:
 * phones slide their keyboard over the page without telling the layout. Writes
 * --chat-view and --chat-lift on the window (DexterPuppet.module.css). Returns
 * whether the screen is too short for Dexter to stand on top.
 */
export function useChatFit(panelRef, isOpen) {
  const [cramped, setCramped] = useState(false);

  useEffect(() => {
    const view = window.visualViewport;
    const panel = panelRef.current;
    if (!isOpen || !panel || !view) return undefined;

    const fit = () => {
      if (view.scale > 1.05) return; // zoomed in by hand: leave the window where it is
      const keyboard = window.innerHeight - view.height > KEYBOARD_PX;
      const lift = keyboard ? Math.max(0, window.innerHeight - view.height - view.offsetTop) : 0;
      panel.toggleAttribute("data-lifted", keyboard);
      panel.style.setProperty("--chat-lift", `${Math.round(lift)}px`);
      if (keyboard) panel.style.setProperty("--chat-view", `${Math.round(view.height)}px`);
      else panel.style.removeProperty("--chat-view");
      setCramped(view.height < CRAMPED_PX);
    };
    fit();
    view.addEventListener("resize", fit);
    view.addEventListener("scroll", fit);
    return () => {
      view.removeEventListener("resize", fit);
      view.removeEventListener("scroll", fit);
    };
  }, [isOpen, panelRef]);

  return cramped;
}
