import type { Deck, Word } from "@/lib/types";
import { decksA1 } from "./a1";
import { decksA2 } from "./a2";
import { decksB1 } from "./b1";

export const DECKS: Deck[] = [...decksA1, ...decksA2, ...decksB1];
export const DECK_BY_ID = new Map(DECKS.map((deck) => [deck.id, deck]));

/** The spaced-repetition id of a word. */
export function wordId(deckId: string, word: Word): string {
  return `${deckId}:${word.bs}`;
}

export function findWord(id: string): { deck: Deck; word: Word } | undefined {
  const split = id.indexOf(":");
  const deck = DECK_BY_ID.get(id.slice(0, split));
  const word = deck?.words.find((item) => item.bs === id.slice(split + 1));
  return deck && word ? { deck, word } : undefined;
}

export const WORD_COUNT = DECKS.reduce((sum, deck) => sum + deck.words.length, 0);
