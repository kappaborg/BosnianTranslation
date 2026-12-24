import { sample, shuffle } from "./text";
import type { Deck, Exercise, Word } from "./types";

type Random = () => number;

/** Strip a trailing clarification: "to work, to do" -> first gloss only is NOT wanted; keep the gloss as written. */
function others(deck: Deck, word: Word, n: number, random: Random): Word[] {
  return sample(deck.words.filter((item) => item.bs !== word.bs && item.en !== word.en), n, random);
}

/**
 * A learning session for part of a deck: recognise each word, recall it,
 * match a handful and finally type them. Returns the exercises and a map
 * from exercise to word so results can feed spaced repetition.
 */
export function vocabSession(deck: Deck, words: Word[], random: Random = Math.random): { exercises: Exercise[]; wordOf: Map<Exercise, Word> } {
  const wordOf = new Map<Exercise, Word>();
  const recognise: Exercise[] = [];
  const recall: Exercise[] = [];
  const type: Exercise[] = [];

  for (const word of words) {
    const wrong = others(deck, word, 3, random);
    const toEnglish = shuffle([word.en, ...wrong.map((item) => item.en)], random);
    const a: Exercise = {
      t: "choice",
      q: "What does this mean?",
      bs: word.bs,
      options: toEnglish,
      a: toEnglish.indexOf(word.en),
      optLang: "en",
      why: word.ex ? `{${word.ex[0]}} ${word.ex[1]}` : undefined,
    };
    recognise.push(a);
    wordOf.set(a, word);

    const toBosnian = shuffle([word.bs, ...wrong.map((item) => item.bs)], random);
    const b: Exercise = { t: "choice", q: `How do you say **${word.en}**?`, options: toBosnian, a: toBosnian.indexOf(word.bs) };
    recall.push(b);
    wordOf.set(b, word);

    const c: Exercise = { t: "translate", to: "bs", q: word.en, a: [word.bs.replace(/[()[\]|]/g, "")], label: "Type it in Bosnian." };
    type.push(c);
    wordOf.set(c, word);
  }

  const matches: Exercise[] = [];
  for (let i = 0; i + 4 <= words.length; i += 5) {
    const group = words.slice(i, i + 5);
    matches.push({ t: "match", pairs: group.map((word): [string, string] => [word.bs, word.en]) });
  }

  return {
    exercises: [...recognise, ...matches.slice(0, 1), ...shuffle(recall, random), ...matches.slice(1, 2), ...shuffle(type, random)],
    wordOf,
  };
}
