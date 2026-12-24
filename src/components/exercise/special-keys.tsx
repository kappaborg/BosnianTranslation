"use client";

import type { RefObject } from "react";

const LETTERS = ["č", "ć", "đ", "š", "ž"];

/** Buttons that type the five Bosnian letters missing from most keyboards. */
export function SpecialKeys({
  target,
  onInsert,
}: {
  target: RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
  onInsert: (value: string) => void;
}) {
  const insert = (letter: string) => {
    const el = target.current;
    if (!el) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const next = el.value.slice(0, start) + letter + el.value.slice(end);
    onInsert(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + 1, start + 1);
    });
  };
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Bosnian letters">
      {LETTERS.map((letter) => (
        <button
          key={letter}
          type="button"
          // Keep focus in the text field while tapping a letter.
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => insert(letter)}
          className="bs size-10 rounded-lg border border-line bg-surface text-lg font-medium hover:border-river hover:text-river-deep"
          aria-label={`Type ${letter}`}
        >
          {letter}
        </button>
      ))}
    </div>
  );
}
