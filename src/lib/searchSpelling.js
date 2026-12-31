// Spelling help for the product search: "rotry" → "rotary", "heidolf" →
// "heidolph". There is no list of mistakes to maintain. A word that finds
// nothing useful is compared with the words the catalogue itself uses, so a new
// product's name is understood as soon as the product is added.

const MIN_LENGTH = 4;
// At or above this a word is one of ours: it is in a product's name, brand or category.
const OURS = 8;
// Used on more products' pages than this, a word is not a mistake.
const COMMON = 8;

const words = (text) => text.split(" ").filter((word) => word.length > 2 && !/^\d+$/.test(word));

/**
 * The words to compare with. `entries`: one per product, all text already
 * normalised — { name, brand, category, keywords, text }.
 */
export function buildVocabulary(entries) {
  const weights = new Map();
  // Two words typed as one ("freezedryer"), and how they are really written.
  const joined = new Map();
  // How many products use a word anywhere on their page.
  const inText = new Map();
  const add = (text, weight) => words(text).forEach((word) => weights.set(word, (weights.get(word) ?? 0) + weight));

  for (const { name, brand, category, keywords, text } of entries) {
    add(name, 10);
    add(brand, 10);
    add(category, 8);
    add(keywords, 0.2);
    for (const phrase of [name, category]) {
      const parts = phrase.split(" ");
      parts.slice(1).forEach((part, index) => {
        if (/^[a-z]{3,}$/.test(parts[index]) && /^[a-z]{3,}$/.test(part)) joined.set(parts[index] + part, `${parts[index]} ${part}`);
      });
    }
    new Set(words(text)).forEach((word) => inText.set(word, (inText.get(word) ?? 0) + 1));
  }
  return { weights, joined, inText };
}

const changeCost = (from, to) => (from === to ? 0 : isVowel(from) && isVowel(to) ? 0.6 : 1);
const isVowel = (letter) => "aeiouy".includes(letter);

/**
 * Letters to add, drop, change or swap to turn `a` into `b`; Infinity above
 * `max`. One vowel for another ("rotory") is the likeliest slip, so it counts less.
 */
function editDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return Infinity;
  let beforeLast = [];
  let last = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + changeCost(a[i - 1], b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], beforeLast[j - 2] + 1);
    }
    if (Math.min(...row) > max) return Infinity;
    beforeLast = last;
    last = row;
  }
  return last[b.length] <= max ? last[b.length] : Infinity;
}

const mistakesAllowed = (word) => (word.length <= 5 ? 1 : word.length <= 9 ? 2 : 3);

function closestWord(word, { weights, joined, inText }) {
  // Model numbers and short words ("ph", "uv") are too easily "corrected" into others.
  if (word.length < MIN_LENGTH || /\d/.test(word) || (weights.get(word) ?? 0) >= OURS) return word;

  // A real word, or the start of one still being typed: only a much more likely
  // neighbour one letter away may replace it ("ph metre" → "ph meter").
  const uses = inText.get(word) ?? 0;
  if (uses > COMMON) return word;
  let real = uses > 0 || weights.has(word);
  if (!real) for (const known of inText.keys()) if (known.startsWith(word)) { real = true; break; }
  const max = real ? 1 : mistakesAllowed(word);

  let best = null;
  const consider = (candidate, replacement, weight, distance) => {
    if (distance > max + 0.5) return;
    const score = distance - (candidate[0] === word[0] ? 0.5 : 0) - Math.log10(weight + 1) * 0.25;
    if (!best || score < best.score) best = { replacement, score };
  };
  for (const [known, weight] of weights) {
    if (known.startsWith(word) || (real && weight < OURS)) continue;
    let distance = editDistance(word, known, max);
    // The mistake may come before the word is finished: "centrifud".
    if (!real && distance > 1 && known.length > word.length) distance = Math.min(distance, editDistance(word, known.slice(0, word.length), max) + 0.5);
    consider(known, known, weight, distance);
  }
  if (word.length >= 7) for (const [known, phrase] of joined) consider(known, phrase, OURS, editDistance(word, known, max));
  return best?.replacement ?? word;
}

/** The query with its misspelt words put right, or null when nothing changes. */
export function correctSpelling(query, vocabulary) {
  const corrected = query.split(" ").map((word) => closestWord(word, vocabulary)).join(" ");
  return corrected === query ? null : corrected;
}
