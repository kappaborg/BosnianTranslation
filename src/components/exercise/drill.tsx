"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import type { Exercise } from "@/lib/types";
import { ExerciseSession } from "./session";

/**
 * A launcher for generated drills. `make` is called on every start, so each
 * run gets a fresh set of questions.
 */
export function GeneratedDrill({
  make,
  title,
  blurb,
  sessionKey,
  exit,
  cta = "Start drill",
  children,
}: {
  make: () => Exercise[];
  title: string;
  blurb: string;
  sessionKey: string;
  exit: { href: string; label: string };
  cta?: string;
  /** Optional controls (tense or case pickers) shown above the start button. */
  children?: React.ReactNode;
}) {
  const [run, setRun] = useState<{ id: number; exercises: Exercise[] } | null>(null);
  const start = () => setRun((current) => ({ id: (current?.id ?? 0) + 1, exercises: make() }));

  if (run && run.exercises.length) {
    return (
      <div>
        <ExerciseSession key={run.id} exercises={run.exercises} sessionKey={sessionKey} title={title} exit={exit} onRestart={start} />
        <p className="mt-4 text-center">
          <button type="button" className="text-sm text-muted underline underline-offset-4 hover:text-ink" onClick={() => setRun(null)}>
            Stop and change the settings
          </button>
        </p>
      </div>
    );
  }
  return (
    <div className="panel p-6 sm:p-8">
      <h3 className="text-xl">{title}</h3>
      <p className="mt-1.5 max-w-prose text-muted">{blurb}</p>
      {children && <div className="mt-5">{children}</div>}
      <button type="button" className="btn btn-primary mt-6" onClick={start}>
        <Play className="size-4 fill-current" aria-hidden /> {cta}
      </button>
    </div>
  );
}

/** Pressable chips for choosing one or more options. At least one stays on. */
export function ChipPicker<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string; sub?: string }[];
  value: T[];
  onChange: (next: T[]) => void;
}) {
  const toggle = (id: T) => {
    const next = value.includes(id) ? value.filter((item) => item !== id) : [...value, id];
    if (next.length) onChange(next);
  };
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-muted">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => {
          const on = value.includes(option.id);
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(option.id)}
              className={`rounded-xl border-[1.5px] px-3.5 py-2 text-left text-[0.9675rem] font-medium leading-tight ${
                on ? "border-river bg-river-tint text-river-deep" : "border-line bg-surface hover:border-river"
              }`}
            >
              {option.label}
              {option.sub && <span lang="bs" className="bs block text-sm font-normal italic opacity-80">{option.sub}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
