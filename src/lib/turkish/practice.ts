import { hashString, seeded, shuffle } from "@/lib/text";
import type { Exercise } from "@/lib/types";
import type { TrLesson, TrWord } from "./types";

/**
 * The practice set of a lesson: the exercises written for it, with recall and
 * typing questions for its words woven in. Typing a word is what moves it
 * through spaced repetition, so `wordOf` maps those questions back to words.
 * The order is fixed per lesson, so the server and the browser agree on it.
 */
export function lessonPractice(lesson: TrLesson): { exercises: Exercise[]; wordOf: Map<Exercise, TrWord> } {
  const random = seeded(hashString(lesson.id));
  const wordOf = new Map<Exercise, TrWord>();
  const written = lesson.exercises;
  const matched = new Set(written.flatMap((ex) => (ex.t === "match" ? ex.pairs.map((pair) => pair[0]) : [])));

  // "How do you say...?" for the words the matching exercise leaves out.
  const recall: Exercise[] = lesson.words
    .filter((word) => !matched.has(word.tr))
    .map((word) => {
      const wrong = shuffle(lesson.words.filter((other) => other.id !== word.id), random).slice(0, 3);
      const options = shuffle([word.tr, ...wrong.map((other) => other.tr)], random);
      return { t: "choice", q: `How do you say **${word.en}**?`, options, a: options.indexOf(word.tr) };
    });

  const type: Exercise[] = shuffle(lesson.words, random).map((word) => {
    const ex: Exercise = { t: "translate", to: "tr", q: word.en, a: [word.tr], label: "Type it in Turkish." };
    wordOf.set(ex, word);
    return ex;
  });

  const listening = written.filter((ex) => ex.t === "listen");
  const rest = written.filter((ex) => ex.t !== "listen");
  return { exercises: [...rest, ...recall, ...listening, ...type], wordOf };
}
