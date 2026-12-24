/**
 * Turkish suffixation: vowel harmony, consonant assimilation and buffer letters.
 * A suffix is written as a template (content/turkish/morphology.ts) and realised
 * against whatever it attaches to.
 */
import type { Harmony, HarmonyRule, Segmentation, Stem, Suffix } from "./types";

const BACK = new Set(["a", "ı", "o", "u"]);
const FRONT = new Set(["e", "i", "ö", "ü"]);
const ROUNDED = new Set(["o", "u", "ö", "ü"]);
export const VOWELS = new Set([...BACK, ...FRONT]);
const VOICELESS = new Set(["f", "s", "t", "k", "ç", "ş", "h", "p"]);
const LOW = new Set(["a", "e"]);

/** What a suffix needs to know about the word so far. */
export interface Context {
  front: boolean;
  rounded: boolean;
  vowelFinal: boolean;
  voicelessFinal: boolean;
}

/** The last vowel decides harmony; the last letter decides buffers and d/t. */
export function contextOf(word: string): Context {
  let front = false;
  let rounded = false;
  for (const ch of word) {
    if (VOWELS.has(ch)) {
      front = FRONT.has(ch);
      rounded = ROUNDED.has(ch);
    }
  }
  const last = word[word.length - 1] ?? "";
  return { front, rounded, vowelFinal: VOWELS.has(last), voicelessFinal: VOICELESS.has(last) };
}

function fourfold(front: boolean, rounded: boolean): string {
  return front ? (rounded ? "ü" : "i") : rounded ? "u" : "ı";
}

/** The form a template takes in a given context: "lAr" after "ev" is "ler". */
export function realize(template: string, context: Context): string {
  let out = "";
  let i = 0;
  while (i < template.length) {
    const ch = template[i];
    if (ch === "(") {
      const close = template.indexOf(")", i);
      const buffer = template.slice(i + 1, close);
      // (I) is a linking vowel, wanted after a consonant; any other buffer is a consonant, wanted after a vowel.
      if (buffer === "I") {
        if (!context.vowelFinal) out += fourfold(context.front, context.rounded);
      } else if (context.vowelFinal) {
        out += buffer;
      }
      i = close + 1;
      continue;
    }
    if (ch === "A") out += context.front ? "e" : "a";
    else if (ch === "I") out += fourfold(context.front, context.rounded);
    else if (ch === "D") out += context.voicelessFinal ? "t" : "d";
    else out += ch;
    i += 1;
  }
  return out;
}

/** Every distinct form a suffix can take. */
export function allomorphs(suffix: Suffix): string[] {
  const out: string[] = [];
  for (const front of [false, true]) {
    for (const rounded of [false, true]) {
      for (const vowelFinal of [false, true]) {
        for (const voicelessFinal of vowelFinal ? [false] : [false, true]) {
          const surface = realize(suffix.template, { front, rounded, vowelFinal, voicelessFinal });
          if (!out.includes(surface)) out.push(surface);
        }
      }
    }
  }
  return out;
}

/** Which harmony rule picked the vowel of a suffix attached to `base`. */
export function harmonyRule(harmony: Harmony, base: string): HarmonyRule {
  const context = contextOf(base);
  if (harmony === "twofold") return context.front ? "twofold-front" : "twofold-back";
  if (harmony === "fourfold") {
    const vowel = fourfold(context.front, context.rounded);
    return vowel === "ı" ? "fourfold-i-dotless" : vowel === "ü" ? "fourfold-u-umlaut" : vowel === "u" ? "fourfold-u" : "fourfold-i";
  }
  return "invariant";
}

/**
 * Attach suffixes to a stem, in order. Handles the three things that change
 * letters already written: a low vowel dropping before -(I)yor (başla, başlıyor),
 * a suffix-final consonant softening before a vowel (gelecek, geleceğim) and a
 * stem-final consonant softening before a vowel (git, gidecek).
 */
export function attach(stem: Stem | string, ids: string[], suffixes: Suffix[]): Segmentation {
  const base = typeof stem === "string" ? { surface: stem, soft: undefined } : stem;
  let word = base.surface;
  const parts: { id: string; surface: string }[] = [];
  let slot = -Infinity;

  for (const [index, id] of ids.entries()) {
    const suffix = suffixes.find((item) => item.id === id);
    if (!suffix) throw new Error(`unknown suffix: ${id}`);
    if (suffix.slot < slot) throw new Error(`suffix out of slot order: ${id}`);
    slot = suffix.slot;

    if (suffix.deletesLowVowel && LOW.has(word[word.length - 1] ?? "")) {
      word = word.slice(0, -1);
      const previous = parts[parts.length - 1];
      if (previous) previous.surface = previous.surface.slice(0, -1);
    }

    let surface = realize(suffix.template, contextOf(word));
    const previous = parts[parts.length - 1];
    if (previous && VOWELS.has(surface[0] ?? "")) {
      const softened = suffixes.find((item) => item.id === previous.id)?.softensFinal?.[word[word.length - 1] ?? ""];
      if (softened) {
        word = word.slice(0, -1) + softened;
        previous.surface = previous.surface.slice(0, -1) + softened;
        surface = realize(suffix.template, contextOf(word));
      }
    }
    if (index === 0 && base.soft && word === base.surface && VOWELS.has(surface[0] ?? "")) {
      word = base.soft;
      surface = realize(suffix.template, contextOf(word));
    }

    parts.push({ id, surface });
    word += surface;
  }

  const suffixLength = parts.reduce((sum, part) => sum + part.surface.length, 0);
  return { stem: word.slice(0, word.length - suffixLength), suffixes: parts };
}

export function surfaceOf(segmentation: Segmentation): string {
  return segmentation.stem + segmentation.suffixes.map((suffix) => suffix.surface).join("");
}
