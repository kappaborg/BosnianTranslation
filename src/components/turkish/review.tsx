"use client";

import { CardReview, type ReviewCard } from "@/components/vocab/flashcard-review";
import { WORD_BY_KEY } from "@/content/turkish/course";

function turkishCard(id: string): ReviewCard | undefined {
  const found = WORD_BY_KEY.get(id);
  return found && { group: found.lesson.trTitle, en: found.word.en, word: found.word.tr, audio: found.word.audio };
}

/** Spaced-repetition review of the Turkish words learned so far. */
export function TurkishReview() {
  return <CardReview find={turkishCard} />;
}
