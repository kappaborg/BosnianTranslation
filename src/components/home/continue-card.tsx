"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ALL_LESSONS, lessonHref, lessonKey } from "@/content/course";
import { dueWords, useHydrated, useProgress } from "@/lib/progress";

/** The primary call to action: start, or carry on from the first unfinished lesson. */
export function ContinueButton() {
  const progress = useProgress();
  const hydrated = useHydrated();
  const started = hydrated && Object.keys(progress.done).length > 0;
  const upcoming = ALL_LESSONS.find(({ lesson, unit }) => !progress.done[lessonKey(lesson, unit.id)]) ?? ALL_LESSONS[0];
  const due = hydrated ? dueWords(progress).length : 0;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link href={started ? lessonHref(upcoming.lesson, upcoming.unit.id) : "/learn"} className="btn btn-primary !min-h-13 !px-6 text-lg">
        {started ? "Continue the course" : "Start the course"} <ArrowRight className="size-5" aria-hidden />
      </Link>
      {due > 0 ? (
        <Link href="/vocabulary/review" className="btn btn-secondary !min-h-13">
          Review {due} {due === 1 ? "word" : "words"}
        </Link>
      ) : (
        <Link href="/grammar" className="btn btn-secondary !min-h-13">Browse the grammar</Link>
      )}
      {started && (
        <p className="w-full text-[0.9675rem] text-muted">
          Up next: <span className="font-medium text-ink">{upcoming.lesson.title}</span> in {upcoming.unit.title}
        </p>
      )}
    </div>
  );
}
