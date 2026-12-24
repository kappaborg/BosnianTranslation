"use client";

import { Check } from "lucide-react";
import { useHydrated, useProgress } from "@/lib/progress";

/** A small tick with the best score, shown once an activity has been finished. */
export function DoneMark({ id, className = "" }: { id: string; className?: string }) {
  const progress = useProgress();
  const hydrated = useHydrated();
  const done = hydrated ? progress.done[id] : undefined;
  if (!done) return <span className={`inline-block size-7 shrink-0 rounded-full border-2 border-dashed border-line ${className}`} aria-hidden />;
  return (
    <span
      className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-river text-on-river ${className}`}
      title={`Best score ${done.best}%`}
    >
      <Check className="size-4" aria-hidden />
      <span className="sr-only">Completed, best score {done.best}%</span>
    </span>
  );
}

export function BestScore({ id }: { id: string }) {
  const progress = useProgress();
  const hydrated = useHydrated();
  const done = hydrated ? progress.done[id] : undefined;
  if (!done) return null;
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-river-deep">
      <Check className="size-4" aria-hidden /> Best score {done.best}%
    </span>
  );
}
