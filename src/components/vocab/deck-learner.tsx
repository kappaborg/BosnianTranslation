"use client";

import { ArrowRight, Play } from "lucide-react";
import { useMemo, useState } from "react";
import { ExerciseSession } from "@/components/exercise/session";
import { SpeakButton } from "@/components/speak-button";
import { reviewWord, useHydrated, useProgress } from "@/lib/progress";
import type { Deck, Exercise, Word } from "@/lib/types";
import { vocabSession } from "@/lib/vocab-drill";

const CHUNK = 6;

/**
 * Teaches a deck six words at a time: meet the words on cards, then practise
 * them. Every first answer updates that word's spaced-repetition box.
 */
export function DeckLearner({ deck, next }: { deck: Deck; next?: { href: string; label: string } }) {
  const progress = useProgress();
  const hydrated = useHydrated();
  const [stage, setStage] = useState<"idle" | "cards" | "practice">("idle");
  const [chunk, setChunk] = useState<Word[]>([]);
  const [card, setCard] = useState(0);
  const [session, setSession] = useState<{ id: number; exercises: Exercise[]; wordOf: Map<Exercise, Word> } | null>(null);

  const id = (word: Word) => `${deck.id}:${word.bs}`;
  const unseen = useMemo(
    () => (hydrated ? deck.words.filter((word) => !progress.srs[`${deck.id}:${word.bs}`]) : deck.words),
    [deck, progress.srs, hydrated],
  );
  const seenCount = deck.words.length - unseen.length;

  const begin = (words: Word[]) => {
    setChunk(words);
    setCard(0);
    setStage("cards");
  };
  const practise = () => {
    const made = vocabSession(deck, chunk);
    setSession((current) => ({ id: (current?.id ?? 0) + 1, ...made }));
    setStage("practice");
  };

  if (stage === "practice" && session) {
    const lastChunk = unseen.length === 0;
    return (
      <ExerciseSession
        key={session.id}
        exercises={session.exercises}
        sessionKey={`vocab:${deck.id}`}
        title={`Words: ${deck.title}`}
        exit={{ href: "/vocabulary", label: "All decks" }}
        next={lastChunk ? next : undefined}
        onRestart={() => setStage("idle")}
        onFirstAnswer={(ex, ok) => {
          // Typing is the real test of a word, so only that moves it between boxes.
          const word = session.wordOf.get(ex);
          if (word && ex.t === "translate") reviewWord(id(word), ok);
        }}
      />
    );
  }

  if (stage === "cards") {
    const word = chunk[card];
    const last = card === chunk.length - 1;
    return (
      <div className="mx-auto max-w-xl">
        <p className="mb-3 text-sm text-muted">New word {card + 1} of {chunk.length}</p>
        <div key={word.bs} className="panel anim-pop p-7 sm:p-9">
          <div className="flex items-start gap-2">
            <p lang="bs" className="bs flex-1 text-4xl font-semibold sm:text-5xl">{word.bs}</p>
            <SpeakButton text={word.bs} />
          </div>
          <p className="mt-2 text-2xl text-muted">{word.en}</p>
          {(word.g || word.note) && (
            <p className="mt-3 text-[0.9675rem] text-muted">
              {word.g && <span className="mr-2 rounded bg-sunken px-1.5 py-0.5 text-xs font-semibold">{{ m: "masculine", f: "feminine", n: "neuter" }[word.g]}</span>}
              {word.note}
            </p>
          )}
          {word.ex && (
            <div className="mt-6 border-l-[3px] border-lily pl-4">
              <p lang="bs" className="bs text-xl">{word.ex[0]}</p>
              <p className="text-muted">{word.ex[1]}</p>
            </div>
          )}
        </div>
        <div className="mt-5 flex items-center justify-between">
          <button type="button" className="btn btn-quiet" onClick={() => setCard((n) => n - 1)} disabled={card === 0}>Back</button>
          {last ? (
            <button type="button" className="btn btn-primary" onClick={practise}>Practise these words <ArrowRight className="size-4" aria-hidden /></button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => setCard((n) => n + 1)} autoFocus>Next word <ArrowRight className="size-4" aria-hidden /></button>
          )}
        </div>
      </div>
    );
  }

  const nextChunk = unseen.slice(0, CHUNK);
  return (
    <div className="panel flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8">
      <div>
        <h3 className="text-xl">{unseen.length ? "Learn this deck" : "You have met every word here"}</h3>
        <p className="mt-1.5 max-w-prose text-muted">
          {unseen.length
            ? `Six new words at a time: see each one, then choose, match and type it. ${seenCount} of ${deck.words.length} started.`
            : "They will come back for review on a spacing schedule. You can also practise a random handful now."}
        </p>
      </div>
      {unseen.length ? (
        <button type="button" className="btn btn-primary" onClick={() => begin(nextChunk)}>
          <Play className="size-4 fill-current" aria-hidden /> {seenCount ? "Learn the next words" : "Start learning"}
        </button>
      ) : (
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            const words = [...deck.words].sort(() => Math.random() - 0.5).slice(0, CHUNK);
            setChunk(words);
            const made = vocabSession(deck, words);
            setSession((current) => ({ id: (current?.id ?? 0) + 1, ...made }));
            setStage("practice");
          }}
        >
          <Play className="size-4 fill-current" aria-hidden /> Practise six words
        </button>
      )}
    </div>
  );
}
