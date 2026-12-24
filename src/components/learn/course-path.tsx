"use client";

import { BookOpenText, Check, Layers, MessagesSquare, Trophy } from "lucide-react";
import Link from "next/link";
import { lessonHref, lessonKey, LEVELS, UNITS } from "@/content/course";
import { useHydrated, useProgress } from "@/lib/progress";
import type { LessonRef } from "@/lib/types";

const KIND: Record<LessonRef["kind"], { icon: typeof Check; label: string }> = {
  grammar: { icon: BookOpenText, label: "Grammar" },
  vocab: { icon: Layers, label: "Vocabulary" },
  dialogue: { icon: MessagesSquare, label: "Dialogue" },
  review: { icon: Trophy, label: "Review" },
};

/** The whole course as a path, with the learner's progress marked on it. */
export function CoursePath() {
  const progress = useProgress();
  const hydrated = useHydrated();
  const isDone = (key: string) => hydrated && Boolean(progress.done[key]);

  // The first unfinished lesson is "up next".
  let upNext: string | null = null;
  for (const unit of UNITS) {
    for (const lesson of unit.lessons) {
      if (!upNext && !isDone(lessonKey(lesson, unit.id))) upNext = lesson.id;
    }
  }

  return (
    <div className="space-y-16">
      {LEVELS.map((level) => (
        <section key={level.id} aria-labelledby={`level-${level.id}`}>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-ink pb-3">
            <h2 id={`level-${level.id}`} className="text-3xl">
              <span className="text-river-deep">{level.id}</span> {level.name}
            </h2>
            <p className="text-muted">{level.blurb}</p>
          </div>

          <div className="mt-8 space-y-10">
            {UNITS.filter((unit) => unit.level === level.id).map((unit) => {
              const number = UNITS.indexOf(unit) + 1;
              const finished = unit.lessons.filter((lesson) => isDone(lessonKey(lesson, unit.id))).length;
              return (
                <article key={unit.id} id={unit.id} className="grid scroll-mt-24 gap-x-10 gap-y-4 lg:grid-cols-[17rem_minmax(0,1fr)]">
                  <header>
                    <p className="text-sm font-semibold text-muted">Unit {number}</p>
                    <h3 className="mt-1 text-2xl">{unit.title}</h3>
                    <p lang="bs" className="bs text-lg italic text-muted">{unit.bsTitle}</p>
                    <p className="mt-2 text-[0.9675rem] text-muted">{unit.goal}</p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-sunken">
                        <div className="h-full rounded-full bg-river transition-[width]" style={{ width: `${(finished / unit.lessons.length) * 100}%` }} />
                      </div>
                      <span className="text-sm tabular-nums text-muted">{finished}/{unit.lessons.length}</span>
                    </div>
                  </header>

                  <ol className="panel divide-y divide-line">
                    {unit.lessons.map((lesson) => {
                      const key = lessonKey(lesson, unit.id);
                      const done = isDone(key);
                      const next = lesson.id === upNext;
                      const kind = KIND[lesson.kind];
                      return (
                        <li key={lesson.id}>
                          <Link
                            href={lessonHref(lesson, unit.id)}
                            className={`group flex items-center gap-4 px-4 py-3.5 first:rounded-t-[1.125rem] last:rounded-b-[1.125rem] hover:bg-river-tint sm:px-5 ${next ? "bg-lily-tint" : ""}`}
                          >
                            <span
                              className={`flex size-9 shrink-0 items-center justify-center rounded-full ${
                                done ? "bg-river text-on-river" : next ? "bg-lily text-ink" : "bg-sunken text-muted"
                              }`}
                            >
                              {done ? <Check className="size-5" aria-hidden /> : <kind.icon className="size-[1.15rem]" aria-hidden />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-semibold group-hover:text-river-deep">{lesson.title}</span>
                              <span className="text-sm text-muted">
                                {kind.label}
                                {done && hydrated ? `, best ${progress.done[key].best}%` : ""}
                              </span>
                            </span>
                            {next && <span className="rounded-md bg-lily px-2 py-1 text-sm font-semibold text-ink">Up next</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
