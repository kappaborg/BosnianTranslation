import type { Metadata } from "next";
import { CoursePath } from "@/components/learn/course-path";
import { ALL_LESSONS, UNITS } from "@/content/course";

export const metadata: Metadata = {
  title: "Bosnian course, A1 to B1",
  description: `A guided Bosnian course in ${UNITS.length} units and ${ALL_LESSONS.length} lessons: vocabulary, grammar, dialogues and reviews from beginner to intermediate.`,
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Kurs bosanskog jezika</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">The course</h1>
        <p className="mt-4 text-xl text-muted">
          {UNITS.length} units, {ALL_LESSONS.length} lessons. Work down the path in order, or jump to whatever you need today. Nothing is locked.
        </p>
      </header>
      <div className="mt-12">
        <CoursePath />
      </div>
    </div>
  );
}
