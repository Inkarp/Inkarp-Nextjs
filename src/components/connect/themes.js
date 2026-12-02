// Themes for the one-screen /follow design. Each changes colours, the card
// shape (curved or pill) and how the channel icons keep moving.
//   shape  "curved" = softly rounded cards · "pill" = capsule cards
//   motion float | glow | sway | hop | orbit | tilt
export const FOLLOW_THEMES = [
  { key: "classic", name: "Classic", shape: "curved", motion: "float", note: "White curved cards, icons floating gently." },
  { key: "midnight", name: "Midnight glass", shape: "curved", motion: "glow", note: "Frosted glass cards on dark navy, glowing icons." },
  { key: "red", name: "Inkarp red", shape: "pill", motion: "sway", note: "White capsule cards on Inkarp red, icons swaying." },
  { key: "tint", name: "Soft tint", shape: "pill", motion: "hop", note: "Capsule cards tinted in each channel's colour, icons hopping." },
  { key: "aurora", name: "Aurora", shape: "curved", motion: "orbit", note: "Glass cards on a slowly moving colour gradient, icons circling." },
  { key: "paper", name: "Ink & paper", shape: "curved", motion: "tilt", note: "Bold outlined cards with a hard shadow on cream, icons tilting." },
];

export const DEFAULT_FOLLOW_THEME = "classic";
