/**
 * Shared content types.
 *
 * Answer patterns
 * ---------------
 * Wherever an exercise takes typed or built answers, each accepted answer is a
 * pattern that `expandPattern` (lib/text.ts) turns into every accepted variant:
 *   "(Ja) pijem [kafu|kahvu]"  ->  "Ja pijem kafu", "pijem kafu", "Ja pijem kahvu", "pijem kahvu"
 *   ( ... )   optional part
 *   [a|b|c]   alternatives
 * Comparison ignores case, punctuation and extra spaces. A Bosnian answer typed
 * without diacritics (c for č) is accepted with a reminder.
 *
 * Inline markup
 * -------------
 * English prose (p, tip, why, q):  {dobar dan} renders as Bosnian text, **x** as bold.
 * Bosnian strings (examples, table cells): *radim* highlights the form being taught.
 */

export type Level = "A1" | "A2" | "B1";

/** The languages taught here. Text is tagged with one of these, or "en". */
export type TargetLang = "bs" | "tr";
export type Lang = TargetLang | "en";

export type Exercise =
  /**
   * Multiple choice. `bs` is an optional Bosnian sentence shown above the options (use ___ for a gap).
   * `optLang` is the language of the options; left out, they are in the language being taught.
   * `audio` names a recorded clip played with the question.
   */
  | { t: "choice"; q: string; bs?: string; options: string[]; a: number; optLang?: Lang; why?: string; audio?: string }
  /** Type the missing word. `s` is a Bosnian sentence containing exactly one ___. `hint` is usually the dictionary form. */
  | { t: "fill"; s: string; a: string[]; hint?: string; en?: string; why?: string }
  /** Arrange word tiles into a Bosnian sentence. `a` is one pattern; its first expansion supplies the tiles. */
  | { t: "build"; en: string; a: string; extra?: string[]; why?: string }
  /**
   * Type a full translation. `to` is the language the learner writes in.
   * `label` and `qLang` are for generated rewrite drills ("Put this sentence into the past tense").
   */
  | { t: "translate"; to: Lang; q: string; a: string[]; why?: string; label?: string; qLang?: Lang }
  /** Match pairs: [the language being taught, English]. 4-6 pairs. */
  | { t: "match"; q?: string; pairs: [string, string][] }
  /**
   * Listen to a clip and type what was said. `parts` cuts the answer into its stem and
   * suffixes, [surface] or [surface, suffix id], so feedback can point at the piece that went wrong.
   */
  | { t: "listen"; q?: string; audio: string; a: string; parts?: ([string] | [string, string])[]; why?: string };

export type Block =
  | { k: "h"; text: string }
  | { k: "p"; text: string }
  | { k: "tip"; title?: string; text: string }
  | { k: "examples"; items: { bs: string; en: string; note?: string }[] }
  /** `bsCols` lists the column indexes holding Bosnian text (rendered in the Bosnian typeface). */
  | { k: "table"; caption?: string; head: string[]; rows: string[][]; bsCols?: number[] }
  /** Live conjugation table from lib/verbs.ts. `verb` is the infinitive. */
  | { k: "conj"; verb: string; tense: Tense }
  /** Live declension table from lib/nouns.ts. `noun` is the nominative singular. */
  | { k: "decl"; noun: string };

export type Tense = "present" | "past" | "future";

export interface GrammarTopic {
  id: string;
  title: string;
  /** The Bosnian name of the topic, e.g. "Prezent". */
  bsTitle: string;
  level: Level;
  /** One sentence: what the learner will be able to do. */
  summary: string;
  group: "Sounds & basics" | "Nouns & cases" | "Verbs & tenses" | "Building sentences" | "Describing";
  blocks: Block[];
  exercises: Exercise[];
}

export interface Word {
  bs: string;
  en: string;
  /** Gender for nouns. */
  g?: "m" | "f" | "n";
  note?: string;
  /** Example sentence: [Bosnian, English]. */
  ex?: [string, string];
}

export interface Deck {
  id: string;
  title: string;
  bsTitle: string;
  level: Level;
  blurb: string;
  words: Word[];
}

export interface Phrase {
  bs: string;
  en: string;
  note?: string;
}

export interface PhraseGroup {
  id: string;
  title: string;
  bsTitle: string;
  blurb: string;
  phrases: Phrase[];
}

export interface Dialogue {
  id: string;
  title: string;
  bsTitle: string;
  level: Level;
  setting: string;
  lines: { who: string; bs: string; en: string }[];
  /** Words worth noticing: [Bosnian, English]. */
  notes?: [string, string][];
  exercises: Exercise[];
}

export type LessonRef =
  | { id: string; kind: "vocab"; title: string; deck: string }
  | { id: string; kind: "grammar"; title: string; topic: string }
  | { id: string; kind: "dialogue"; title: string; dialogue: string }
  | { id: string; kind: "review"; title: string };

export interface Unit {
  id: string;
  title: string;
  bsTitle: string;
  level: Level;
  /** What the learner can do after this unit. */
  goal: string;
  lessons: LessonRef[];
}
