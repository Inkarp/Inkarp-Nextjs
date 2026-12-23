// Dexter, Inkarp's lab guide: his artwork, his moods and the places he
// appears. One file, so any place can be switched off without touching the
// page it sits on (see the Dexter Everywhere plan).
import { DEXTER_FACES } from "./dexterFaces";

// Today's Dexter (public/dexter.png). A mood shows through motion and a small
// prop; when its new face is imported (scripts/import-dexter-faces.mjs, from
// the ChatGPT set) the face is used instead, with the same motion.
export const DEXTER_ART = {
  figure: "/assets/dexter/dexter-figure.webp",
  bust: "/assets/dexter/dexter-bust.webp",
  alt: "Dexter, Inkarp's lab guide",
};

export const DEXTER_MOODS = {
  hello: { label: "Hello", line: "Hi, I'm Dexter. Ask me anything about the instruments here." },
  listening: { label: "Listening", line: "Go on, I'm following." },
  wow: { label: "Wow", line: "That's everything I need.", prop: "spark" },
  thinking: { label: "Thinking", line: "Give me a moment…", prop: "dots" },
  worried: { label: "Worried", line: "One thing needs fixing first.", prop: "drop" },
  low: { label: "Low", line: "That didn't work." },
  puzzled: { label: "Puzzled", line: "Hmm, I can't find that.", prop: "question" },
  celebrate: { label: "Celebrate", line: "Done. Thank you!", prop: "confetti" },
};

export const MOOD_KEYS = Object.keys(DEXTER_MOODS);

// Extra poses from the ChatGPT set, for tip cards, forms, the chat and thank-you.
export const DEXTER_POSES = {
  pointing: "Pointing",
  clipboard: "Clipboard",
  tablet: "Tablet",
  thumbsup: "Thumbs up",
};

/** The artwork for a mood or pose: its new face when imported, else today's Dexter. */
export function dexterArt(name, size = "figure") {
  return DEXTER_FACES[name]?.[size]?.src ?? DEXTER_ART[size];
}

/** Width ÷ height of a mood's full figure (today's Dexter is 371 × 640). */
export function dexterFigureRatio(name) {
  const figure = DEXTER_FACES[name]?.figure;
  return figure ? figure.width / figure.height : 371 / 640;
}

/** Whether a mood or pose has its new face yet. */
export const hasNewFace = (name) => Boolean(DEXTER_FACES[name]);

// One switch per place. Off until each phase ships; /dexter-preview shows
// them all regardless.
export const DEXTER_PLACES = {
  notFound: true,
  errorPage: true,
  emptyStates: true,
  noResults: true,
  forms: true,
  thankYou: true,
  workflowStages: false,
  productFaqs: false,
  productTools: false,
  compare: false,
  quoteList: false,
  solutionFinder: false,
  headerSearch: false,
  // The chat button: "edge" (Dexter leans out from the edge of the screen),
  // "stage" (he peeks through the curtains of a tiny stage) or "previous" (the
  // "Ask Dexter" button as before). See any of them on any page with
  // ?chat=edge, ?chat=stage or ?chat=previous (chatLook in Festive.jsx).
  chat: "edge",
  homeIntro: false,
  footer: false,
};

// The one picture the moving Dexter is made from: his "hello" pose, unchanged.
export const DEXTER_PUPPET = "/assets/dexter/dexter-puppet.webp";

// How his chat stage and chat window dress up while a campaign runs, by the
// campaign's `variant` (src/data/campaigns.js): coloured lights, and for
// Christmas snow and his Santa hat as well. `box` is where the hat's picture
// lies on his own (x, y, width, height in its 1254 px space). Any other day
// the stage is plain red velvet.
const LAMPS = ["#ffc62e", "#ff8a1f"];
export const DEXTER_FESTIVE = {
  christmas: {
    hat: { src: "/assets/dexter/santa/hat.webp", box: [380, -120, 750, 450] },
    lights: ["#ffc62e", "#ff4d4d", "#2fc27a", "#4aa6ff"],
    snow: true,
  },
  diwali: { lights: LAMPS },
  dussehra: { lights: LAMPS },
  navratri: { lights: LAMPS },
  "ganesh-chaturthi": { lights: LAMPS },
  "flag-wave": { lights: ["#ff9933", "#ffffff", "#1fa345"] },
};

/** What Dexter says when he steps out: the time of day, plus the festival when one is on. */
export function dexterWish(hour, festival) {
  const partOfDay = hour >= 5 && hour < 12 ? "morning" : hour >= 12 && hour < 17 ? "afternoon" : "evening";
  return {
    title: `Good ${partOfDay}!`,
    text: festival ? `${festival} from all of us at Inkarp.` : "I'm Dexter. What are you looking for?",
  };
}
