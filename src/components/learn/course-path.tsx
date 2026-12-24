"use client";

import { BookOpenText, Check, Layers, MessagesSquare, Trophy } from "lucide-react";
import Link from "next/link";
import { useCourse } from "@/components/course-context";
import { lessonHref, lessonKey, LEVELS, UNITS } from "@/content/course";
import { useHydrated, useProgress } from "@/lib/progress";
import type { LessonRef } from "@/lib/types";

type Icon = typeof Check;

/** A course laid out for display: levels hold units, units hold lessons. */
export interface PathLevel {
  id: string;
  name: string;
  blurb: string;
  units: PathUnit[];
}
export interface PathUnit {
  id: string;
  title: string;
  /** The title in the language being learned. */
  nativeTitle?: string;
  goal: string;
  lessons: PathLesson[];
}
export interface PathLesson {
  id: string;
  /** The key the lesson is stored under in the learner's progress. */
  key: string;
  href: string;
  title: string;
  nativeTitle?: string;
  /** What kind of lesson it is, shown under the title. */
  label: string;
  icon: Icon;
}

const KIND: Record<LessonRef["kind"], { icon: Icon; label: string }> = {
  grammar: { icon: BookOpenText, label: "Grammar" },
  vocab: { icon: Layers, label: "Vocabulary" },
  dialogue: { icon: MessagesSquare, label: "Dialogue" },
  review: { icon: Trophy, label: "Review" },
};

const BOSNIAN: PathLevel[] = LEVELS.map((level) => ({
  ...level,
  units: UNITS.filter((unit) => unit.level === level.id).map((unit) => ({
    id: unit.id,
    title: unit.title,
    nativeTitle: unit.bsTitle,
    goal: unit.goal,
    lessons: unit.lessons.map((lesson) => ({
      id: lesson.id,
      key: lessonKey(lesson, unit.id),
      href: lessonHref(lesson, unit.id),
      title: lesson.title,
      ...KIND[lesson.kind],
    })),
  })),
}));

/** The whole Bosnian course as a path, with the learner's progress marked on it. */
export function CoursePath() {
  return <PathView levels={BOSNIAN} />;
}

/** A course as a path: every unit with its lessons, the finished ones ticked and the next one marked. */
export function PathView({ levels }: { levels: PathLevel[] }) {
  const course = useCourse();
  const progress = useProgress();
  const hydrated = useHydrated();
  const isDone = (key: string) => hydrated && Boolean(progress.done[key]);

  const units = levels.flatMap((level) => level.units);
  // The first unfinished lesson is "up next".
  const upNext = units.flatMap((unit) => unit.lessons).find((lesson) => !isDone(lesson.key))?.key ?? null;

  return (
    <div className="space-y-16">
      {levels.map((level) => (
        <section key={level.id} aria-labelledby={`level-${level.id}`}>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-ink pb-3">
            <h2 id={`level-${level.id}`} className="text-3xl">
              <span className="text-river-deep">{level.id}</span> {level.name}
            </h2>
            <p className="text-muted">{level.blurb}</p>
          </div>

          <div className="mt-8 space-y-10">
            {level.units.map((unit) => {
              const finished = unit.lessons.filter((lesson) => isDone(lesson.key)).length;
              return (
                <article key={unit.id} id={unit.id} className="grid scroll-mt-24 gap-x-10 gap-y-4 lg:grid-cols-[17rem_minmax(0,1fr)]">
                  <header>
                    <p className="text-sm font-semibold text-muted">Unit {units.indexOf(unit) + 1}</p>
                    <h3 className="mt-1 text-2xl">{unit.title}</h3>
                    {unit.nativeTitle && <p lang={course.id} className="bs text-lg italic text-muted">{unit.nativeTitle}</p>}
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
                      const done = isDone(lesson.key);
                      const next = lesson.key === upNext;
                      return (
                        <li key={lesson.id}>
                          <Link
                            href={lesson.href}
                            className={`group flex items-center gap-4 px-4 py-3.5 first:rounded-t-[1.125rem] last:rounded-b-[1.125rem] hover:bg-river-tint sm:px-5 ${next ? "bg-lily-tint" : ""}`}
                          >
                            <span
                              className={`flex size-9 shrink-0 items-center justify-center rounded-full ${
                                done ? "bg-river text-on-river" : next ? "bg-lily text-ink" : "bg-sunken text-muted"
                              }`}
                            >
                              {done ? <Check className="size-5" aria-hidden /> : <lesson.icon className="size-[1.15rem]" aria-hidden />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-semibold group-hover:text-river-deep">
                                {lesson.nativeTitle && <span lang={course.id} className="bs mr-2">{lesson.nativeTitle}</span>}
                                <span className={lesson.nativeTitle ? "font-normal text-muted group-hover:text-river-deep" : ""}>{lesson.title}</span>
                              </span>
                              <span className="text-sm text-muted">
                                {lesson.label}
                                {done && hydrated ? `, best ${progress.done[lesson.key].best}%` : ""}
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
