"use client";

import { useMemo } from "react";
import { PracticeLauncher } from "@/components/exercise/launcher";
import { LESSON_BY_ID, lessonHref, lessonKey, nextLesson, wordKey } from "@/content/turkish/course";
import { reviewWord } from "@/lib/progress";
import { lessonPractice } from "@/lib/turkish/practice";

/** The practice at the end of a Turkish lesson. Each word typed correctly joins the review deck. */
export function LessonPractice({ lessonId }: { lessonId: string }) {
  const lesson = LESSON_BY_ID.get(lessonId)!;
  const { exercises, wordOf } = useMemo(() => lessonPractice(lesson), [lesson]);
  const next = nextLesson(lessonId);
  return (
    <PracticeLauncher
      exercises={exercises}
      sessionKey={lessonKey(lessonId)}
      title="Lesson practice"
      blurb={`${exercises.length} questions, about ${Math.round(exercises.length * 0.45)} minutes. Listen, match, and type the new words and their suffixes.`}
      exit={{ href: "/turkish/learn", label: "Back to the course" }}
      next={next ? { href: lessonHref(next.id), label: `Next: ${next.trTitle}` } : { href: "/turkish/vocabulary/review", label: "Review your words" }}
      onFirstAnswer={(ex, ok) => {
        const word = wordOf.get(ex);
        if (word) reviewWord(wordKey(word.id), ok);
      }}
    />
  );
}
