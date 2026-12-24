import type { Metadata } from "next";
import Link from "next/link";
import { ClipButton } from "@/components/clip-button";
import { DoneMark } from "@/components/done-mark";
import { DueBanner } from "@/components/vocab/deck-progress";
import { lessonHref, lessonKey, lessonsOf, UNITS, WORDS } from "@/content/turkish/course";

export const metadata: Metadata = {
  title: "Turkish vocabulary",
  description: `The ${WORDS.length} Turkish words of the course, lesson by lesson, with recorded audio and spaced-repetition review.`,
};

export default function TurkishVocabularyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="tr" className="bs text-xl italic text-muted">Kelimeler</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Vocabulary</h1>
        <p className="mt-4 text-xl text-muted">
          {WORDS.length} words, eight to a lesson. Type a word correctly in its lesson and spaced repetition starts bringing it back.
        </p>
      </header>

      <div className="mt-8 max-w-3xl"><DueBanner start="Finish a lesson to add its words." /></div>

      <div className="mt-12 space-y-14">
        {UNITS.map((unit, index) => (
          <section key={unit.id} aria-labelledby={`words-${unit.id}`}>
            <h2 id={`words-${unit.id}`} className="flex items-center gap-3 text-2xl">
              <span className="level">{unit.level}</span> Unit {index + 1}: {unit.title}
            </h2>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              {lessonsOf(unit.id).map((lesson) => (
                <div key={lesson.id} className="panel p-5">
                  <div className="flex items-center gap-3">
                    <DoneMark id={lessonKey(lesson.id)} />
                    <Link href={lessonHref(lesson.id)} className="group min-w-0 flex-1">
                      <span lang="tr" className="bs text-xl font-semibold group-hover:text-river-deep">{lesson.trTitle}</span>{" "}
                      <span className="text-muted">{lesson.title}</span>
                    </Link>
                  </div>
                  <ul className="mt-3 divide-y divide-line border-t border-line">
                    {lesson.words.map((word) => (
                      <li key={word.id} className="flex items-center gap-2 py-1.5">
                        <span lang="tr" className="bs w-2/5 text-lg font-medium">{word.tr}</span>
                        <span className="flex-1 text-muted">{word.en}</span>
                        <ClipButton clip={word.audio} label={word.tr} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
