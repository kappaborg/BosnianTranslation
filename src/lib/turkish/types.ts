import type { Exercise, Level } from "@/lib/types";

/** A word taught in a lesson. `audio` names a clip in public/audio/tr. */
export interface TrWord {
  id: string;
  tr: string;
  en: string;
  audio: string;
}

export interface TrLine {
  who: string;
  tr: string;
  en: string;
  audio: string;
}

export interface TrLesson {
  id: string;
  /** The unit this lesson belongs to. */
  unit: string;
  /** The Turkish half of the title, e.g. "Nerede?". */
  trTitle: string;
  title: string;
  words: TrWord[];
  dialogue: TrLine[];
  exercises: Exercise[];
}

export interface TrUnit {
  id: string;
  title: string;
  level: Level;
  /** What the learner can do after this unit. */
  goal: string;
}

export interface TrParagraph {
  id: string;
  unit: string;
  title: string;
  text: string;
  en: string;
}

export type Harmony = "twofold" | "fourfold" | "invariant";

export type HarmonyRule =
  | "twofold-back"
  | "twofold-front"
  | "fourfold-i"
  | "fourfold-i-dotless"
  | "fourfold-u"
  | "fourfold-u-umlaut"
  | "invariant";

export interface Suffix {
  id: string;
  /** Position in the word: suffixes attach in rising slot order, one per slot. */
  slot: number;
  /** See content/turkish/morphology.ts for the template letters. */
  template: string;
  harmony: Harmony;
  attachesTo: "noun" | "verb";
  gloss: string;
  /** The suffix swallows a final a/e of what it attaches to (başla + ıyor = başlıyor). */
  deletesLowVowel?: boolean;
  /** Final consonants that soften when a vowel follows this suffix (gelecek + im = geleceğim). */
  softensFinal?: Record<string, string>;
}

export interface Stem {
  surface: string;
  /** The stem as it appears before a vowel, when its last consonant softens (git, gid). */
  soft?: string;
  en: string;
  type: "noun" | "verb";
}

/** A word cut into its stem and suffixes. */
export interface Segmentation {
  stem: string;
  suffixes: { id: string; surface: string }[];
}
