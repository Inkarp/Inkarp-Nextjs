// The figures the Carousel 12 Plus preview draws, read from the page's own
// technical specifications as written. A line it cannot read is left out
// (null), and the part of the preview that needs it falls back to the page's
// words.

const spec = (product, label) => product.technicalSpecs?.find((row) => row.label === label)?.value ?? "";
const RANGE = /(-?\d+(?:\.\d+)?)\s*(?:to|–|-)\s*(-?\d+(?:\.\d+)?)/;

function tube(product, label, name) {
  const text = spec(product, label);
  const match = text.match(RANGE);
  return match ? { name, label, text, min: Number(match[1]), max: Number(match[2]) } : null;
}

export function carouselRanges(product) {
  const heatingText = spec(product, "Heating Range");
  const heats = [...heatingText.matchAll(/(\d+(?:\.\d+)?)\s*°C/g)].map((match) => Number(match[1]));
  const coolingText = spec(product, "Cooling (with reservoir)");
  const cool = coolingText.match(/(-\d+(?:\.\d+)?)\s*°C/);
  const accuracyText = spec(product, "Temperature Accuracy");
  const accuracy = accuracyText.match(/±\s*(\d+(?:\.\d+)?)/);
  const positions = Number.parseInt(spec(product, "Positions"), 10);

  return {
    tubes: [
      tube(product, "Reduced-Volume Tube Volume", "Reduced-volume tubes"),
      tube(product, "Standard Tube Volume", "Standard tubes"),
    ].filter(Boolean),
    heatingText,
    sustainedMax: heats[0] ?? null,
    briefMax: heats[1] ?? null,
    coolingText,
    coolMin: cool ? Number(cool[1]) : null,
    accuracyText,
    accuracy: accuracy ? Number(accuracy[1]) : null,
    positions: Number.isFinite(positions) ? positions : 12,
  };
}
