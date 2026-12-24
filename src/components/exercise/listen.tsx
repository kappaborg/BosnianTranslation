"use client";

import { useEffect, useRef, useState } from "react";
import { ClipButton } from "@/components/clip-button";
import { useCourse } from "@/components/course-context";
import { Prose } from "@/components/markup";
import { gradeWord, labelled, type GradedPart, type Piece } from "@/lib/turkish/grade";
import type { Exercise } from "@/lib/types";
import { SpecialKeys } from "./special-keys";
import type { Answer } from "./views";

type Listen = Extract<Exercise, { t: "listen" }>;

const piecesOf = (ex: Listen): Piece[] => ex.parts ?? [[ex.a]];

/** The answer of a listening exercise cut into its labelled pieces. */
export function wordParts(ex: Listen): GradedPart[] {
  return labelled(piecesOf(ex));
}

/**
 * Hear a word, type it. Marked suffix by suffix (see lib/turkish/grade.ts),
 * so this exercise is for the Turkish course.
 */
export function ListenView({ ex, locked, onAnswer }: { ex: Listen; locked: boolean; onAnswer: (answer: Answer) => void }) {
  const course = useCourse();
  const [value, setValue] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const submit = () => {
    if (locked || !value.trim()) return;
    const grade = gradeWord(value, piecesOf(ex));
    onAnswer({ ...grade, model: ex.a, modelLang: course.id, given: value });
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <p className="text-lg font-medium"><Prose lang={course.id}>{ex.q ?? "Type what you hear."}</Prose></p>
      <ClipButton clip={ex.audio} label="Play the recording" autoPlay variant="bar" className="mt-4" />
      <input
        ref={ref}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        disabled={locked}
        lang={course.id}
        aria-label="What you heard"
        placeholder={course.say.placeholder}
        autoCapitalize="none"
        autoCorrect="off"
        autoComplete="off"
        spellCheck={false}
        className="field bs mt-5 !text-xl"
      />
      {!locked && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <SpecialKeys target={ref} onInsert={setValue} />
          <button type="submit" className="btn btn-primary" disabled={!value.trim()}>Check</button>
        </div>
      )}
    </form>
  );
}
