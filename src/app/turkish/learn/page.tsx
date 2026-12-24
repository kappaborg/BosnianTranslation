import type { Metadata } from "next";
import { TurkishPath } from "@/components/turkish/path";
import { LESSONS, UNITS } from "@/content/turkish/course";

export const metadata: Metadata = {
  title: "Turkish course for beginners",
  description: `A guided Turkish course in ${UNITS.length} units and ${LESSONS.length} lessons: new words with audio, a dialogue and listening and typing practice in every lesson.`,
};

export default function TurkishLearnPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="tr" className="bs text-xl italic text-muted">Türkçe kursu</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">The course</h1>
        <p className="mt-4 text-xl text-muted">
          {UNITS.length} units, {LESSONS.length} lessons. Work down the path in order, or jump to whatever you need today. Nothing is locked.
        </p>
      </header>
      <div className="mt-12">
        <TurkishPath />
      </div>
    </div>
  );
}
