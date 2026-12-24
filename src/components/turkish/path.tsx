"use client";

import { BookOpenText } from "lucide-react";
import { PathView, type PathLevel } from "@/components/learn/course-path";
import { LEVEL, lessonHref, lessonKey, lessonsOf, UNITS } from "@/content/turkish/course";

const TURKISH: PathLevel[] = [
  {
    ...LEVEL,
    units: UNITS.map((unit) => ({
      id: unit.id,
      title: unit.title,
      goal: unit.goal,
      lessons: lessonsOf(unit.id).map((lesson) => ({
        id: lesson.id,
        key: lessonKey(lesson.id),
        href: lessonHref(lesson.id),
        title: lesson.title,
        nativeTitle: lesson.trTitle,
        label: `${lesson.words.length} words, a dialogue and practice`,
        icon: BookOpenText,
      })),
    })),
  },
];

/** The Turkish course as a path, with the learner's progress marked on it. */
export function TurkishPath() {
  return <PathView levels={TURKISH} />;
}
