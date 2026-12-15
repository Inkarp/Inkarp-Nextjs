import { getProductBySlug } from "@/data/products/principals";
import { productWorkflows } from "@/data/productWorkflows";

// The product the three previews are built on: the richest product page.
export const PREVIEW_SLUG = "hei-vap-core-rotary-evaporator";

export const previewMetadata = (option) => ({
  title: `Product page preview ${option} | Inkarp`,
  description: "Preview of a redesigned Inkarp product page.",
  robots: { index: false, follow: false },
});

export function previewProduct() {
  const product = getProductBySlug(PREVIEW_SLUG);
  const sections = product.longForm?.sections ?? [];
  return {
    product,
    workflow: productWorkflows[product.slug] ?? sections.find((s) => s.key === "workflow"),
    performance: sections.find((s) => s.key === "performance"),
    stats: product.longForm?.stats ?? product.stats ?? [],
  };
}

/**
 * The rest of the live page under a preview: every section as it is, less
 * the stats bar (its figures are in the preview's hero) and less the section
 * the preview redesigns (`strip`: "workflow", "suitability" or "calculator").
 */
export function bodyProduct(product, strip) {
  const longForm = {
    ...product.longForm,
    stats: [],
    sections: (product.longForm?.sections ?? []).filter((section) => !(strip === "workflow" && section.key === "workflow")),
  };
  const body = { ...product, longForm };
  if (strip === "suitability") delete body.suitability;
  if (strip === "calculator") delete body.calculator;
  return body;
}

// The ranges the method check (preview B) draws, read from the technical
// specifications as written; a line it cannot read is left out.
const specText = (product, label) => product.technicalSpecs?.find((spec) => spec.label === label)?.value;
const RANGE = /(\d+(?:\.\d+)?)\s*(?:–|-|to)\s*(\d+(?:\.\d+)?)/;

export function methodRanges(product) {
  const speedText = specText(product, "Speed Range");
  const speedMatch = speedText?.match(RANGE);
  const tempText = specText(product, "Temperature Range");
  const lane = (word) => {
    const part = tempText?.split("/").find((piece) => piece.toLowerCase().includes(word));
    const match = part?.match(RANGE);
    return match ? [Number(match[1]), Number(match[2])] : null;
  };
  const accuracyText = specText(product, "Control Accuracy");
  const accuracyMatch = accuracyText?.match(/±\s*(\d+(?:\.\d+)?)/);
  const overheatText = specText(product, "Overheat Protection");
  const overheatMatch = overheatText?.match(/(\d+(?:\.\d+)?)\s*°C/);
  const water = lane("water");
  const oil = lane("oil");
  return {
    speed: speedMatch ? { min: Number(speedMatch[1]), max: Number(speedMatch[2]), text: speedText } : null,
    temperature: water || oil ? { water, oil, text: tempText } : null,
    accuracy: accuracyMatch ? { value: Number(accuracyMatch[1]), text: accuracyText } : null,
    overheat: overheatMatch ? { value: Number(overheatMatch[1]), text: overheatText } : null,
  };
}
