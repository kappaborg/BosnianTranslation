"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { BestScore } from "@/components/done-mark";
import type { Exercise } from "@/lib/types";
import { ExerciseSession } from "./session";

/** A "start practice" panel that turns into the exercise session when started. */
export function PracticeLauncher({
  exercises,
  sessionKey,
  title,
  exit,
  next,
  blurb,
  onFirstAnswer,
}: {
  exercises: Exercise[];
  sessionKey: string;
  title: string;
  exit: { href: string; label: string };
  next?: { href: string; label: string };
  blurb?: string;
  /** Passed on to the session: called once per question with the first-try result. */
  onFirstAnswer?: (ex: Exercise, ok: boolean) => void;
}) {
  const [run, setRun] = useState(0);
  if (run > 0) {
    return (
      <ExerciseSession
        key={run}
        exercises={exercises}
        sessionKey={sessionKey}
        title={title}
        exit={exit}
        next={next}
        onRestart={() => setRun((n) => n + 1)}
        onFirstAnswer={onFirstAnswer}
      />
    );
  }
  const minutes = Math.max(2, Math.round(exercises.length * 0.45));
  return (
    <div className="panel flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8">
      <div>
        <h3 className="text-xl">{title}</h3>
        <p className="mt-1.5 text-muted">
          {blurb ?? `${exercises.length} questions, about ${minutes} minutes. Choose, fill in, build and translate sentences.`}
        </p>
        <div className="mt-2"><BestScore id={sessionKey} /></div>
      </div>
      <button type="button" className="btn btn-primary" onClick={() => setRun(1)}>
        <Play className="size-4 fill-current" aria-hidden /> Start practice
      </button>
    </div>
  );
}
