import { getAllProducts } from "@/data/products/principals";
import { getProductSearchText, normalizeSearchValue, productSearchRank } from "@/lib/productSearch";
import { buildVocabulary, correctSpelling } from "@/lib/searchSpelling";

// The website's product search: the header search, /products and the contact
// form's product suggestions all find their products here (server only).

// Words people add that say nothing about which product they want.
const FILLER = new Set("a an and any are best buy company cost dealer dealers distributor distributors equipment find for from how in india inkarp instrument instruments is lab laboratory machine machines manufacturer manufacturers me need near of on or price prices product products quotation quote rate sale supplier suppliers the to used want what which with".split(" "));

let index;
let vocabulary;
let brandWords;

function getIndex() {
  index ??= getAllProducts().map((product) => {
    const name = normalizeSearchValue(product.name);
    const brand = normalizeSearchValue(product.principalName);
    const category = normalizeSearchValue(product.category);
    const keywords = normalizeSearchValue([
      product.industry, product.applications, product.processApplication, product.synonymUseCaseKeywords,
      product.searchKeywords, product.searchTags, product.tags, product.keywords,
    ].flat(3).filter((value) => typeof value === "string").join(" "));
    return { product, name, brand, category, keywords, text: getProductSearchText(product) };
  });
  return index;
}

const getVocabulary = () => (vocabulary ??= buildVocabulary(getIndex()));

const startsAWord = (text, term) => ` ${text}`.includes(` ${term}`);
// "ro" and "ph" are inside hundreds of other words, so they must begin a word.
const isShort = (term) => /^[a-z]{1,3}$/.test(term);
// What the product is called or used for, and what it is called.
const about = ({ name, brand, category, keywords }) => `${name} ${brand} ${category} ${keywords}`;
const inTitle = ({ name, brand, category }, term) => startsAWord(`${name} ${brand} ${category}`, term);

// "waterbath" also finds "water bath": the letters with spaces left out, from
// the start of a word (not the end of one and the start of the next).
const spacedOut = (term) => (term.length < 3 ? null : new RegExp(` ${[...term].join(" ?")}`));

// "viscometry" → "viscom…": the part that viscometer and viscometry
// share. Only for long words, and only looked for in titles.
const stem = (term) => (/^[a-z]{7,}$/.test(term) ? term.slice(0, Math.ceil(term.length * 0.6)) : term);

// "freeze dryers" also finds a freeze dryer; the brand Waters stays Waters.
function singular(term) {
  brandWords ??= new Set(getIndex().flatMap(({ brand }) => brand.split(" ")));
  if (!/^[a-z]{4,}[^isu]s$/.test(term) || brandWords.has(term)) return term;
  return term.slice(0, /(x|ch|sh|ss)es$/.test(term) ? -2 : -1);
}

// How directly a product answers the search; its own name counts most.
function rank(entry, query, terms) {
  const share = (test) => terms.filter(test).length / terms.length;
  return productSearchRank(entry.product, query) * 4
    + share((term) => startsAWord(entry.name, term)) * 3
    + share((term) => inTitle(entry, term)) * 2
    + share((term) => inTitle(entry, stem(term)));
}

function ranked(entries, query, terms) {
  return entries
    .map((entry, order) => ({ entry, order, score: rank(entry, query, terms) }))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map(({ entry }) => entry);
}

// The products holding every word. On its own a short one ("ro", "ph") has to be
// in what the product is called or used for; with others, anywhere on its page.
function matching(query) {
  const terms = query.split(" ");
  const joined = terms.join("");
  const alone = terms.length === 1;
  const tests = terms.map((term) => ({ term, short: isShort(term), apart: spacedOut(term) }));
  const found = getIndex().filter((entry) => {
    const holds = ({ term, short, apart }) => {
      if (short && alone) return startsAWord(about(entry), term);
      return (short ? startsAWord(entry.text, term) : entry.text.includes(term)) || apart?.test(` ${entry.text}`);
    };
    return tests.every(holds) || (!alone && joined.length > 4 && entry.text.includes(joined));
  });
  return ranked(found, query, terms);
}

// Adds products named after another form of the same words ("viscometry" → the viscometers).
function withRelated(found, query) {
  const terms = query.split(" ");
  const already = new Set(found);
  const related = getIndex().filter((entry) => !already.has(entry) && terms.every((term) => inTitle(entry, stem(term))));
  return related.length ? ranked([...found, ...related], query, terms) : found;
}

const answersDirectly = (entries, query) => {
  const terms = query.split(" ");
  return entries.some((entry) => productSearchRank(entry.product, query) > 0 || terms.every((term) => inTitle(entry, term)));
};

// No product has every word: the ones that have the most of them in their name,
// brand or category (a word somewhere on the page would bring unrelated ones).
function closest(query) {
  const terms = query.split(" ");
  const scored = getIndex().map((entry) => ({ entry, hits: terms.filter((term) => inTitle(entry, term)).length }));
  const most = Math.max(...scored.map(({ hits }) => hits));
  if (!most) return [];
  return ranked(scored.filter(({ hits }) => hits === most).map(({ entry }) => entry), query, terms);
}

// "centrifuge machine", "rotary evaporator price in india": the words that say
// which product. All of them when there are no others.
function tellingWords(typed) {
  return typed.split(" ").filter((term) => !FILLER.has(term)).join(" ") || typed;
}

function search(typed, exact) {
  const answer = (entries, extra) => ({ products: entries.map(({ product }) => product), correctedTo: "", closest: false, ...extra });
  // A product's whole name may hold such words too, so it is looked for first.
  const named = getIndex().filter(({ product }) => productSearchRank(product, typed) === 4);
  const query = named.length ? typed : tellingWords(typed).split(" ").map(singular).join(" ");
  const found = matching(query);
  if (exact || answersDirectly(found, query)) return answer(found);

  const corrected = correctSpelling(query, getVocabulary());
  if (corrected) {
    const better = matching(corrected);
    const direct = answersDirectly(better, corrected);
    if (direct || (better.length && !found.length)) return answer(direct ? better : withRelated(better, corrected), { correctedTo: corrected });
  }
  const related = withRelated(found, query);
  if (related.length) return answer(related);
  const near = closest(corrected ?? query);
  return answer(near, { closest: near.length > 0 });
}

const MAX_KEPT = 500;
const kept = new Map();

/**
 * The products for what a visitor typed, best answers first.
 * `correctedTo`: the spelling that was searched for instead, if any.
 * `closest`: no product matches every word; these are named after the most of them.
 * `exact`: search for precisely the words typed.
 */
export function searchCatalogue(typed, { exact = false } = {}) {
  const query = normalizeSearchValue(String(typed ?? "").slice(0, 200));
  // Nothing typed is every product; nothing readable (another script) is none.
  if (!query) return { products: String(typed ?? "").trim() ? [] : getAllProducts(), correctedTo: "", closest: false };
  const key = `${exact ? "=" : ""}${query}`;
  let result = kept.get(key);
  if (!result) {
    result = search(query, exact);
    if (kept.size >= MAX_KEPT) kept.delete(kept.keys().next().value);
    kept.set(key, result);
  }
  return result;
}
