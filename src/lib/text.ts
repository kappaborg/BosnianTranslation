/** Text utilities: answer patterns, normalisation and answer checking. */
import type { Lang } from "./types";

const DIACRITICS: Record<string, string> = {
  č: "c", ć: "c", đ: "dj", š: "s", ž: "z",
  Č: "C", Ć: "C", Đ: "Dj", Š: "S", Ž: "Z",
};

export function stripDiacritics(s: string): string {
  return s.replace(/[čćđšžČĆĐŠŽ]/g, (ch) => DIACRITICS[ch] ?? ch);
}

const TURKISH_LETTERS: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };

/** Turkish letters reduced to their closest plain ones. Takes lowercase text. */
export function stripTurkish(s: string): string {
  return s.replace(/[çğıöşü]/g, (ch) => TURKISH_LETTERS[ch] ?? ch);
}

/**
 * Lowercase, drop punctuation, collapse whitespace. Turkish needs its own
 * lowercasing: capital I is ı and capital İ is i.
 */
export function normalize(s: string, lang?: Lang): string {
  return (lang === "tr" ? s.toLocaleLowerCase("tr") : s.toLowerCase())
    .replace(/[’‘`]/g, "'")
    .replace(/[.,!?;:"“”„()\[\]…–—]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const CONTRACTIONS: [RegExp, string][] = [
  [/\bi'm\b/g, "i am"],
  [/\b(you|we|they)'re\b/g, "$1 are"],
  [/\b(he|she|it|that|what|where|who|there|here)'s\b/g, "$1 is"],
  [/\bcan't\b/g, "cannot"],
  [/\bcan not\b/g, "cannot"],
  [/\bwon't\b/g, "will not"],
  [/\b(do|does|did|is|are|was|were|have|has|had|would|should|could|must)n't\b/g, "$1 not"],
  [/\b(i|you|he|she|it|we|they)'ll\b/g, "$1 will"],
  [/\b(i|you|we|they)'ve\b/g, "$1 have"],
  [/\b(i|you|he|she|we|they)'d\b/g, "$1 would"],
  [/\blet's\b/g, "let us"],
];

function normalizeEnglish(s: string): string {
  let out = normalize(s);
  for (const [re, to] of CONTRACTIONS) out = out.replace(re, to);
  return out.replace(/\s+/g, " ").trim();
}

/**
 * Expand an answer pattern into every accepted string. Groups may nest.
 * "(Ja) pijem [kafu|kahvu]" -> ["Ja pijem kafu", "Ja pijem kahvu", "pijem kafu", "pijem kahvu"]
 */
export function expandPattern(pattern: string): string[] {
  let i = 0;
  // sequence := (text | "(" alternatives ")" | "[" alternatives "]")*
  const sequence = (stop: string): string[] => {
    let acc = [""];
    while (i < pattern.length && !stop.includes(pattern[i])) {
      const ch = pattern[i];
      if (ch === "(" || ch === "[") {
        const close = ch === "(" ? ")" : "]";
        i++;
        const options: string[] = [];
        for (;;) {
          options.push(...sequence(`|${close}`));
          if (pattern[i] === "|") {
            i++;
            continue;
          }
          break;
        }
        if (pattern[i] === close) i++;
        if (ch === "(") options.push("");
        acc = acc.flatMap((prefix) => options.map((option) => prefix + option));
      } else {
        acc = acc.map((prefix) => prefix + ch);
        i++;
      }
    }
    return acc;
  };
  const all = sequence("").map((s) => s.replace(/\s+/g, " ").trim());
  return [...new Set(all)];
}

/** The first (canonical) expansion of a pattern: the one shown as the model answer. */
export function canonical(pattern: string): string {
  return expandPattern(pattern)[0] ?? pattern;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let last = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, last + (a[i - 1] === b[j - 1] ? 0 : 1));
      last = tmp;
    }
  }
  return prev[b.length];
}

export type Verdict =
  | { ok: true; note?: "diacritics" | "typo"; model: string }
  | { ok: false; model: string };

/**
 * Check a typed answer against accepted patterns.
 * Bosnian: exact match after normalisation; a match that only differs by
 * missing diacritics is accepted with a note. No typo tolerance, because one
 * letter is usually the whole grammar point (radim / radiš).
 * Turkish: the same, with ç ğ ı ö ş ü as the letters that may be missing.
 * English: contractions are equalised and one small typo is forgiven in longer answers.
 */
export function checkAnswer(input: string, patterns: string[], lang: Lang): Verdict {
  const accepted = patterns.flatMap(expandPattern);
  const model = accepted[0] ?? "";
  if (lang === "en") {
    const given = normalizeEnglish(input);
    if (!given) return { ok: false, model };
    const targets = accepted.map(normalizeEnglish);
    const exact = targets.indexOf(given);
    if (exact !== -1) return { ok: true, model: accepted[exact] };
    const strip = (s: string) => s.replace(/\b(the|a|an)\b/g, " ").replace(/\s+/g, " ").trim();
    const loose = strip(given);
    const near = targets.findIndex((t) => strip(t) === loose);
    if (near !== -1) return { ok: true, model: accepted[near] };
    if (given.length >= 10) {
      const typo = targets.findIndex((t) => levenshtein(t, given) <= 1);
      if (typo !== -1) return { ok: true, note: "typo", model: accepted[typo] };
    }
    return { ok: false, model };
  }
  const given = normalize(input, lang);
  if (!given) return { ok: false, model };
  const targets = accepted.map((a) => normalize(a, lang));
  const exact = targets.indexOf(given);
  if (exact !== -1) return { ok: true, model: accepted[exact] };
  const strip = lang === "tr" ? stripTurkish : stripDiacritics;
  const bare = strip(given);
  const hit = accepted.find((a) => strip(normalize(a, lang)) === bare);
  if (hit) return { ok: true, note: "diacritics", model: hit };
  return { ok: false, model };
}

/** Split a sentence into word tiles, keeping punctuation off the tiles. */
export function tokens(sentence: string): string[] {
  return sentence
    .replace(/[.,!?;:"“”„]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function sample<T>(items: readonly T[], n: number, random: () => number = Math.random): T[] {
  return shuffle(items, random).slice(0, n);
}

/** Small seeded generator so worksheets can be reproduced from a number. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Names and places that keep their capital when they open a sentence-builder exercise. */
const PROPER = new Set(
  (
    "Amra Emir Lejla Haris Selma Adnan Mirza Aida Amina Tarik Jasmin Jasmina Emina Kenan Maja Ana Ivan Marko Sara Lana Dino Alma Edin Nermin Azra Dženan Ajla Faruk Hana Ahmed Mehmed Fatima Merjem Senad Sanela Damir Elma Nina Mak Ivo Meša " +
    "Sarajevo Sarajevu Sarajeva Sarajevom Mostar Mostaru Mostara Mostarom Tuzla Tuzli Tuzle Tuzlu Zenica Zenici Zenicu Zenice Banja Luka Luci Luku Bihać Bihaću Travnik Travniku Jajce Jajcu Blagaj Blagaju " +
    "Bosna Bosni Bosne Bosnu Bosnom Hercegovina Hercegovini Hercegovine Hercegovinu Neretva Neretvi Neretvu Neretve Miljacka Baščaršija Baščaršiji Baščaršiju Baščaršije " +
    "Turska Turskoj Tursku Turske Njemačka Njemačkoj Njemačku Njemačke Amerika Americi Ameriku Amerike Engleska Engleskoj Englesku Hrvatska Hrvatskoj Hrvatsku Srbija Srbiji Srbiju Austrija Austriji Austriju Italija Italiji Italiju Francuska Francuskoj Francusku " +
    "London Londonu Londona Istanbul Istanbulu Istanbula Beč Beču Beča Berlin Berlinu Pariz Parizu Evropa Evropi Evropu Bog Bože Bajram Ramazan Božić Vi Vas Vam"
  ).split(" "),
);

export function isProperNoun(word: string): boolean {
  return PROPER.has(word);
}
