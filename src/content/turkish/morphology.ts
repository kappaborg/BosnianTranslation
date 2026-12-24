import type { HarmonyRule, Stem, Suffix } from "@/lib/turkish/types";

/*
 * The suffixes the course teaches. In a template, capital letters change with the word:
 *   A = a / e (twofold harmony)      I = ı / i / u / ü (fourfold harmony)
 *   D = d / t (t after a voiceless consonant)
 *   (x) = a buffer that appears only where it is needed: (y) and (n) after a vowel, (I) after a consonant.
 * `slot` fixes the order in which suffixes stack; one suffix per slot.
 */
export const SUFFIXES: Suffix[] = [
  { id: "PL", slot: 10, template: "lAr", harmony: "twofold", attachesTo: "noun", gloss: "plural" },
  { id: "POSS.1PL", slot: 20, template: "(I)mIz", harmony: "fourfold", attachesTo: "noun", gloss: "our (1st person plural possessive)" },
  { id: "POSS.1SG", slot: 20, template: "(I)m", harmony: "fourfold", attachesTo: "noun", gloss: "my (1st person singular possessive)" },
  { id: "DAT", slot: 30, template: "(y)A", harmony: "twofold", attachesTo: "noun", gloss: "to (dative)" },
  { id: "GEN", slot: 30, template: "(n)In", harmony: "fourfold", attachesTo: "noun", gloss: "of / …'s (genitive)" },
  { id: "LOC", slot: 30, template: "DA", harmony: "twofold", attachesTo: "noun", gloss: "in/at/on (locative)" },
  { id: "ABL", slot: 30, template: "DAn", harmony: "twofold", attachesTo: "noun", gloss: "from (ablative)" },
  { id: "NEG", slot: 35, template: "mA", harmony: "twofold", attachesTo: "verb", gloss: "not (negation)" },
  { id: "PAST", slot: 40, template: "DI", harmony: "fourfold", attachesTo: "verb", gloss: "did (past tense)" },
  { id: "PROG", slot: 40, template: "(I)yor", harmony: "fourfold", attachesTo: "verb", gloss: "-ing (present continuous)", deletesLowVowel: true },
  { id: "FUT", slot: 40, template: "(y)AcAk", harmony: "twofold", attachesTo: "verb", gloss: "will (future)", softensFinal: { k: "ğ" } },
  { id: "PAST.1SG", slot: 50, template: "(I)m", harmony: "fourfold", attachesTo: "verb", gloss: "I … (1st person ending)" },
];

/** One sentence per harmony outcome, shown when a suffix is attached or mistyped. */
export const HARMONY_RULES: Record<HarmonyRule, string> = {
  "fourfold-i": "After i or e (front, unrounded) this suffix takes i.",
  "fourfold-i-dotless": "After a or ı (back, unrounded) this suffix takes ı — dotless.",
  "fourfold-u": "After o or u (back, rounded) this suffix takes u.",
  "fourfold-u-umlaut": "After ö or ü (front, rounded) this suffix takes ü.",
  "invariant": "This suffix never changes its vowel.",
  "twofold-back": "After a back vowel (a, ı, o, u) this suffix takes a — not e.",
  "twofold-front": "After a front vowel (e, i, ö, ü) this suffix takes e — not a.",
};

/**
 * Words offered in the suffix builder. `soft` is the stem before a vowel (kitap, kitabım; git, gidiyor).
 * Only regular words belong here: su, for one, takes an irregular y (suyum, suyun) that the engine does not know.
 */
export const STEMS: Stem[] = [
  { surface: "anne", en: "mother", type: "noun" },
  { surface: "ev", en: "house", type: "noun" },
  { surface: "kitap", soft: "kitab", en: "book", type: "noun" },
  { surface: "araba", en: "car", type: "noun" },
  { surface: "okul", en: "school", type: "noun" },
  { surface: "uyu", en: "to sleep", type: "verb" },
  { surface: "gel", en: "to come", type: "verb" },
  { surface: "başla", en: "to start", type: "verb" },
  { surface: "git", soft: "gid", en: "to go", type: "verb" },
  { surface: "çalış", en: "to work / study", type: "verb" },
  { surface: "iste", en: "to want", type: "verb" },
  { surface: "yüz", en: "to swim", type: "verb" },
  { surface: "oku", en: "to read", type: "verb" },
  { surface: "konuş", en: "to speak", type: "verb" },
  { surface: "koş", en: "to run", type: "verb" },
  { surface: "bil", en: "to know", type: "verb" },
  { surface: "sev", en: "to love; to like", type: "verb" },
  { surface: "yürü", en: "to walk", type: "verb" },
  { surface: "yap", en: "to do", type: "verb" },
  { surface: "iç", en: "to drink", type: "verb" },
  { surface: "gör", en: "to see", type: "verb" },
];
