import type { Exercise, GrammarTopic } from "@/lib/types";
import { accusative } from "./accusative";
import { adjectives } from "./adjectives";
import { alphabet } from "./alphabet";
import { casesOverview } from "./cases-overview";
import { comparison } from "./comparison";
import { conditional } from "./conditional";
import { dative } from "./dative";
import { futureTense } from "./future-tense";
import { genitive } from "./genitive";
import { imperative } from "./imperative";
import { instrumental } from "./instrumental";
import { locative } from "./locative";
import { modalVerbs } from "./modal-verbs";
import { negationQuestions } from "./negation-questions";
import { nounGender } from "./noun-gender";
import { nounPlural } from "./noun-plural";
import { numbers } from "./numbers";
import { pastTense } from "./past-tense";
import { possessives } from "./possessives";
import { prepositions } from "./prepositions";
import { presentTense } from "./present-tense";
import { pronounsBiti } from "./pronouns-biti";
import { reflexiveVerbs } from "./reflexive-verbs";
import { verbAspect } from "./verb-aspect";
import { vocative } from "./vocative";
import { wordOrder } from "./word-order";

/** Every grammar lesson, in teaching order. */
export const TOPICS: GrammarTopic[] = [
  alphabet,
  pronounsBiti,
  nounGender,
  nounPlural,
  adjectives,
  possessives,
  presentTense,
  negationQuestions,
  accusative,
  locative,
  numbers,
  pastTense,
  reflexiveVerbs,
  futureTense,
  modalVerbs,
  casesOverview,
  genitive,
  dative,
  instrumental,
  vocative,
  prepositions,
  verbAspect,
  wordOrder,
  imperative,
  conditional,
  comparison,
];

export const TOPIC_BY_ID = new Map(TOPICS.map((topic) => [topic.id, topic]));

export const GROUPS: { name: GrammarTopic["group"]; blurb: string }[] = [
  { name: "Sounds & basics", blurb: "The alphabet, the pronouns and the verb to be." },
  { name: "Verbs & tenses", blurb: "Present, past and future, then aspect, commands and would." },
  { name: "Nouns & cases", blurb: "Gender, plural and the seven cases, one at a time." },
  { name: "Describing", blurb: "Adjectives, possessives, numbers and comparison." },
  { name: "Building sentences", blurb: "Questions, negation, prepositions and word order." },
];

/** Every written exercise of one type, across all lessons (optionally limited to some topics). */
export function exercisePool<T extends Exercise["t"]>(type: T, topicIds?: string[]): Extract<Exercise, { t: T }>[] {
  return TOPICS.filter((topic) => !topicIds || topicIds.includes(topic.id)).flatMap((topic) =>
    topic.exercises.filter((ex): ex is Extract<Exercise, { t: T }> => ex.t === type),
  );
}
