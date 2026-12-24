import type { TrLesson, TrUnit, TrWord } from "@/lib/turkish/types";
import { LESSONS } from "./lessons";

export { LESSONS };

/** The Turkish path so far: five A1 units. */
export const UNITS: TrUnit[] = [
  { id: "a1-u01", level: "A1", title: "Hello", goal: "Greet people, say where things are and where you are going, talk about your things and count them." },
  { id: "a1-u02", level: "A1", title: "Whose? And what happened?", goal: "Say whose something is and tell what happened yesterday." },
  { id: "a1-u03", level: "A1", title: "Right now", goal: "Say what you and the people around you are doing at this moment." },
  { id: "a1-u04", level: "A1", title: "Tomorrow's plans", goal: "Talk about tomorrow and make plans." },
  { id: "a1-u05", level: "A1", title: "Saying no", goal: "Say what you are not doing, did not do and do not want." },
];

export const LEVEL = { id: "A1", name: "Beginner", blurb: "First words, and the suffixes that carry most of Turkish grammar." };

export const LESSON_BY_ID = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

export function lessonsOf(unitId: string): TrLesson[] {
  return LESSONS.filter((lesson) => lesson.unit === unitId);
}

export function lessonHref(lessonId: string): string {
  return `/turkish/learn/${lessonId}`;
}

/** Turkish entries share the progress store with Bosnian; the "tr:" prefix keeps them apart. */
export function lessonKey(lessonId: string): string {
  return `tr:lesson:${lessonId}`;
}

/** The spaced-repetition id of a word. */
export function wordKey(wordId: string): string {
  return `tr:${wordId}`;
}

export function nextLesson(lessonId: string): TrLesson | undefined {
  const index = LESSONS.findIndex((lesson) => lesson.id === lessonId);
  return index === -1 ? undefined : LESSONS[index + 1];
}

/** Every word of the course with the lesson that teaches it. A word taught twice counts once. */
export const WORDS: { word: TrWord; lesson: TrLesson }[] = (() => {
  const seen = new Set<string>();
  const out: { word: TrWord; lesson: TrLesson }[] = [];
  for (const lesson of LESSONS) {
    for (const word of lesson.words) {
      if (seen.has(word.id)) continue;
      seen.add(word.id);
      out.push({ word, lesson });
    }
  }
  return out;
})();

export const WORD_BY_KEY = new Map(WORDS.map((entry) => [wordKey(entry.word.id), entry]));
