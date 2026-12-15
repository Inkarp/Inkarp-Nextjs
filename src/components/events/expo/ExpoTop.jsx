"use client";

import { useSyncExternalStore } from "react";
import { currentExpo, expoShows } from "@/data/expoShows";
import ExpoBoard from "./ExpoBoard";
import ExpoShellStall from "./ExpoShellStall";
import { subscribeMinute } from "./expoParts";

const currentId = () => currentExpo().id;

/**
 * The top of the events page: the January 2027 expo whose turn it is
 * (currentExpo in src/data/expoShows.js), in its own layout. Pharmalab Chem
 * Expo's shell stall until the end of 8 January 2027, then Asia Labex's
 * departure board, with nothing to change or deploy.
 *
 * `serverId` is the show the server chose when it made the page (it is made
 * again every hour), so the HTML already has the right section; the visitor's
 * clock takes over once the page has loaded, so a tab left open moves on at
 * midnight too.
 */
export default function ExpoTop({ serverId }) {
  const id = useSyncExternalStore(subscribeMinute, currentId, () => serverId);
  const show = expoShows.find((item) => item.id === id) ?? currentExpo();
  return show.layout === "board" ? <ExpoBoard key={show.id} show={show} /> : <ExpoShellStall key={show.id} show={show} />;
}
