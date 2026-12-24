/**
 * Marks a typed Turkish word piece by piece. The answer is known as a stem and
 * its suffixes, so a mistake can be pinned to one suffix and, when it is a
 * harmony mistake, explained with the rule that was broken.
 */
import { HARMONY_RULES, SUFFIXES } from "@/content/turkish/morphology";
import { normalize, stripTurkish } from "@/lib/text";
import { allomorphs, harmonyRule, VOWELS } from "./morphology";

/** A piece of a word as content files write it: [stem] or [suffix, suffix id]. */
export type Piece = [string] | [string, string];

export interface GradedPart {
  text: string;
  label?: string;
  ok: boolean;
}

export interface WordGrade {
  ok: boolean;
  /** Set when the word was right apart from missing Turkish letters (i for ı, s for ş). */
  note?: "diacritics";
  parts: GradedPart[];
  /** Why the first wrong piece is wrong, when that can be said in a sentence. */
  tip?: string;
}

const SUFFIX_BY_ID = new Map(SUFFIXES.map((suffix) => [suffix.id, suffix]));

/** "to (dative)" is shown under a piece as just "to". */
function shortGloss(id: string): string {
  return (SUFFIX_BY_ID.get(id)?.gloss ?? id).split(" (")[0];
}

/** The pieces of an answer with their labels, all marked right. */
export function labelled(pieces: Piece[]): GradedPart[] {
  return pieces.map(([text, id]) => ({ text, label: id ? shortGloss(id) : "stem", ok: true }));
}

type Match = "exact" | "soft" | "no";
function compare(a: string, b: string): Match {
  if (a === b) return "exact";
  return stripTurkish(a) === stripTurkish(b) ? "soft" : "no";
}

type Op =
  | { kind: "same" | "soft" | "wrong"; at: number; got: string }
  | { kind: "missing"; at: number }
  | { kind: "extra"; before: number; got: string };

/** Line the typed letters up against the answer. A missing diacritic costs nothing. */
function align(typed: string[], target: string[]): Op[] {
  const n = typed.length;
  const m = target.length;
  const cost = (i: number, j: number) => (compare(typed[i - 1], target[j - 1]) === "no" ? 1 : 0);
  const dist = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      dist[i][j] = Math.min(dist[i - 1][j - 1] + cost(i, j), dist[i - 1][j] + 1, dist[i][j - 1] + 1);
    }
  }
  const ops: Op[] = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && dist[i][j] === dist[i - 1][j - 1] + cost(i, j)) {
      const match = compare(typed[i - 1], target[j - 1]);
      ops.push({ kind: match === "exact" ? "same" : match === "soft" ? "soft" : "wrong", at: j - 1, got: typed[i - 1] });
      i--;
      j--;
    } else if (j > 0 && dist[i][j] === dist[i][j - 1] + 1) {
      ops.push({ kind: "missing", at: j - 1 });
      j--;
    } else {
      ops.push({ kind: "extra", before: j, got: typed[i - 1] });
      i--;
    }
  }
  return ops.reverse();
}

const vowelsOf = (text: string) => [...text].filter((ch) => VOWELS.has(ch)).join("");

/** Why `typed` is wrong where `expected` (a form of suffix `id`, attached to `base`) was wanted. */
function explain(id: string, typed: string, expected: string, base: string): string | undefined {
  const suffix = SUFFIX_BY_ID.get(id);
  if (!suffix) return undefined;
  if (allomorphs(suffix).includes(typed)) {
    if (vowelsOf(typed) !== vowelsOf(expected)) return HARMONY_RULES[harmonyRule(suffix.harmony, base)];
    if (typed.replace(/[dt]/g, "") === expected.replace(/[dt]/g, "")) {
      return expected.startsWith("t")
        ? "After a voiceless consonant (f, s, t, k, ç, ş, h, p) the d of this suffix becomes t."
        : "This suffix starts with d here; it turns to t only after a voiceless consonant (f, s, t, k, ç, ş, h, p).";
    }
    return typed.length < expected.length
      ? `After a vowel this suffix needs a buffer letter: -${expected}.`
      : `After a consonant this suffix has no buffer letter: -${expected}.`;
  }
  const other = SUFFIXES.find((item) => item.id !== id && item.slot === suffix.slot && allomorphs(item).includes(typed));
  if (other) return `-${typed} means "${shortGloss(other.id)}". This word needs "${shortGloss(id)}": -${expected}.`;
  return undefined;
}

/** Mark what was typed against an answer given as pieces. */
export function gradeWord(input: string, pieces: Piece[]): WordGrade {
  const parts = labelled(pieces);
  const target = pieces.map(([text]) => text.toLocaleLowerCase("tr"));
  const typed = [...normalize(input, "tr")];
  const letters = target.flatMap((text, part) => [...text].map(() => part));
  const last = target.length - 1;

  const got = target.map(() => "");
  const hard = target.map(() => false);
  let soft = false;
  for (const op of align(typed, [...target.join("")])) {
    // A stray letter between two pieces is charged to the piece it comes before.
    const part = op.kind === "extra" ? (letters[op.before] ?? last) : letters[op.at];
    if (op.kind !== "missing") got[part] += op.got;
    if (op.kind === "soft") soft = true;
    else if (op.kind !== "same") hard[part] = true;
  }

  let tip: string | undefined;
  parts.forEach((part, index) => {
    part.ok = !hard[index];
    const id = pieces[index][1];
    if (!part.ok && id && !tip) tip = explain(id, got[index], target[index], target.slice(0, index).join(""));
  });

  const ok = parts.every((part) => part.ok);
  return { ok, note: ok && soft ? "diacritics" : undefined, parts, tip };
}
