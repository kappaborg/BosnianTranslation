"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { LESSONS, lessonHref, lessonKey } from "@/content/turkish/course";
import { dueWords, hasStarted, useHydrated, useProgress } from "@/lib/progress";

/** The Turkish course's main call to action: start, or carry on from the first unfinished lesson. */
export function TurkishContinue() {
  const progress = useProgress();
  const hydrated = useHydrated();
  const started = hydrated && hasStarted(progress, "tr");
  const upcoming = LESSONS.find((lesson) => !progress.done[lessonKey(lesson.id)]) ?? LESSONS[0];
  const due = hydrated ? dueWords(progress, "tr").length : 0;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link href={started ? lessonHref(upcoming.id) : "/turkish/learn"} className="btn btn-primary !min-h-13 !px-6 text-lg">
        {started ? "Continue the course" : "Start the course"} <ArrowRight className="size-5" aria-hidden />
      </Link>
      {due > 0 ? (
        <Link href="/turkish/vocabulary/review" className="btn btn-secondary !min-h-13">
          Review {due} {due === 1 ? "word" : "words"}
        </Link>
      ) : (
        <Link href="/turkish/grammar" className="btn btn-secondary !min-h-13">Try the suffix builder</Link>
      )}
      {started && (
        <p className="w-full text-[0.9675rem] text-muted">
          Up next: <span lang="tr" className="bs font-medium text-ink">{upcoming.trTitle}</span> ({upcoming.title})
        </p>
      )}
    </div>
  );
}
