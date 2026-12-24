"use client";

import { Check, RotateCcw, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ClipButton } from "@/components/clip-button";
import { useCourse } from "@/components/course-context";
import { SpeakButton } from "@/components/speak-button";
import { findWord } from "@/content/vocab";
import { dueWords, reviewWord, trackedWords, useHydrated, useProgress } from "@/lib/progress";

/** One side-by-side card: English on the front, the language being learned on the back. */
export interface ReviewCard {
  /** Where the word comes from: a deck or a lesson. */
  group: string;
  en: string;
  word: string;
  note?: string;
  /** An example sentence and its translation. */
  ex?: [string, string];
  /** A recorded clip; without one the browser's voice reads the word. */
  audio?: string;
}

function bosnianCard(id: string): ReviewCard | undefined {
  const found = findWord(id);
  return found && { group: found.deck.title, en: found.word.en, word: found.word.bs, note: found.word.note, ex: found.word.ex };
}

/** The review of the Bosnian decks. */
export function FlashcardReview() {
  return <CardReview find={bosnianCard} />;
}

/**
 * Spaced-repetition review: recall the word, turn the card, say honestly whether you knew it.
 * Reviews the words of the course it is rendered in; `find` turns a stored id into a card.
 */
export function CardReview({ find }: { find: (id: string) => ReviewCard | undefined }) {
  const course = useCourse();
  const vocabulary = `${course.base}/vocabulary`;
  const progress = useProgress();
  const hydrated = useHydrated();
  const [queue, setQueue] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tally, setTally] = useState({ known: 0, missed: 0 });

  // Freeze the queue the first time progress is readable, so answering does not reshuffle it.
  if (hydrated && queue === null) setQueue(dueWords(progress, course.id).filter((id) => find(id)).slice(0, 30));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!queue || index >= queue.length) return;
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        setFlipped(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [queue, index]);

  if (!hydrated || queue === null) return <div className="panel h-64 animate-pulse" aria-busy />;

  if (queue.length === 0) {
    const tracked = trackedWords(progress, course.id).length;
    return (
      <div className="panel p-8 text-center">
        <p lang={course.id} className="bs text-3xl font-semibold">{tracked ? course.say.allDone : course.say.noWords}</p>
        <p className="mx-auto mt-3 max-w-md text-muted">
          {tracked
            ? "No words are due right now. Words you missed come back in ten minutes; the rest return over the coming days. Learn some new ones in the meantime."
            : "You have not learned any words yet. The words you learn will show up here when they are due."}
        </p>
        <Link href={tracked ? vocabulary : `${course.base}/learn`} className="btn btn-primary mt-6">{tracked ? "See the words" : "Start the course"}</Link>
      </div>
    );
  }

  if (index >= queue.length) {
    return (
      <div className="panel anim-pop p-8 text-center">
        <p lang={course.id} className="bs text-4xl font-semibold">{course.say.good}</p>
        <p className="mt-3 text-lg text-muted">
          {queue.length} {queue.length === 1 ? "word" : "words"} reviewed: {tally.known} remembered, {tally.missed} to see again soon.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setQueue(null);
              setIndex(0);
              setFlipped(false);
              setTally({ known: 0, missed: 0 });
            }}
          >
            <RotateCcw className="size-4" aria-hidden /> Check for more
          </button>
          <Link href={vocabulary} className="btn btn-secondary">All words</Link>
        </div>
      </div>
    );
  }

  const id = queue[index];
  const card = find(id)!;
  const box = progress.srs[id]?.box ?? 1;
  const answer = (known: boolean) => {
    reviewWord(id, known);
    setTally((current) => ({ known: current.known + (known ? 1 : 0), missed: current.missed + (known ? 0 : 1) }));
    setFlipped(false);
    setIndex((n) => n + 1);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-4 flex items-center gap-4">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-sunken">
          <div className="h-full rounded-full bg-river transition-[width]" style={{ width: `${(index / queue.length) * 100}%` }} />
        </div>
        <span className="text-sm tabular-nums text-muted">{index + 1} / {queue.length}</span>
      </div>

      <div key={id} className="panel anim-pop min-h-72 p-7 sm:p-9">
        <p className="text-sm text-muted">{card.group} · box {box} of 6</p>
        <p className="mt-6 text-3xl font-semibold sm:text-4xl">{card.en}</p>
        {!flipped ? (
          <button type="button" className="btn btn-secondary mt-8" onClick={() => setFlipped(true)} autoFocus>
            Show the {course.language}
          </button>
        ) : (
          <div className="anim-pop mt-6 border-t border-line pt-6">
            <div className="flex items-start gap-2">
              <p lang={course.id} className="bs flex-1 text-4xl font-semibold text-river-deep sm:text-5xl">{card.word}</p>
              {card.audio ? <ClipButton clip={card.audio} label={card.word} autoPlay /> : <SpeakButton text={card.word} />}
            </div>
            {card.note && <p className="mt-2 text-[0.9675rem] text-muted">{card.note}</p>}
            {card.ex && (
              <div className="mt-5 border-l-[3px] border-lily pl-4">
                <p lang={course.id} className="bs text-xl">{card.ex[0]}</p>
                <p className="text-muted">{card.ex[1]}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {flipped && (
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" className="btn btn-secondary !border-madder/50 text-madder" onClick={() => answer(false)}>
            <X className="size-5" aria-hidden /> I did not know it
          </button>
          <button type="button" className="btn btn-primary" onClick={() => answer(true)} autoFocus>
            <Check className="size-5" aria-hidden /> I knew it
          </button>
        </div>
      )}
      {!flipped && <p className="mt-4 text-center text-sm text-muted">Say the {course.language} word out loud, then turn the card.</p>}
    </div>
  );
}
