import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ClipButton } from "@/components/clip-button";
import { DialogueLines } from "@/components/learn/dialogue-lines";
import { PageSkeleton } from "@/components/page-skeleton";
import { LessonPractice } from "@/components/turkish/lesson-practice";
import { LESSON_BY_ID, LESSONS, UNITS } from "@/content/turkish/course";

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ lesson: lesson.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ lesson: string }> }): Promise<Metadata> {
  const lesson = LESSON_BY_ID.get((await params).lesson);
  if (!lesson) return {};
  return {
    title: `${lesson.trTitle} (${lesson.title}): Turkish lesson`,
    description: `Turkish lesson: ${lesson.words.map((word) => word.tr).join(", ")}. With recorded audio, a dialogue and practice.`,
  };
}

export default function TurkishLessonPage({ params }: { params: Promise<{ lesson: string }> }) {
  // The content depends on the URL, so it streams in behind a placeholder and
  // every link to this route can share one prefetched shell.
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ lesson: string }> }) {
  const lesson = LESSON_BY_ID.get((await params).lesson);
  if (!lesson) notFound();
  const unitIndex = UNITS.findIndex((unit) => unit.id === lesson.unit);
  const unit = UNITS[unitIndex];

  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 lg:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/turkish/learn" className="hover:text-river-deep hover:underline">Course</Link>
        <span className="mx-2" aria-hidden>/</span>
        <Link href={`/turkish/learn#${unit.id}`} className="hover:text-river-deep hover:underline">Unit {unitIndex + 1}: {unit.title}</Link>
      </nav>
      <header className="mt-4">
        <p className="flex items-center gap-3">
          <span className="level">{unit.level}</span>
          <span className="text-xl text-muted">{lesson.title}</span>
        </p>
        <h1 lang="tr" className="bs mt-3 text-4xl sm:text-5xl">{lesson.trTitle}</h1>
      </header>

      <section className="mt-10" aria-labelledby="words-h">
        <h2 id="words-h" className="text-2xl">New words</h2>
        <p className="mt-1 text-muted">Play each one and say it out loud. The snail plays it slowly.</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {lesson.words.map((word) => (
            <li key={word.id} className="panel flex items-center gap-2 py-3 pl-4 pr-2">
              <span className="min-w-0 flex-1">
                <span lang="tr" className="bs block text-2xl font-semibold">{word.tr}</span>
                <span className="text-muted">{word.en}</span>
              </span>
              <ClipButton clip={word.audio} label={word.tr} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="dialogue-h">
        <h2 id="dialogue-h" className="text-2xl">Dialogue</h2>
        <div className="mt-2">
          <DialogueLines lines={lesson.dialogue.map((line) => ({ who: line.who, bs: line.tr, en: line.en, audio: line.audio }))} />
        </div>
      </section>

      <section className="mt-12" aria-labelledby="practice-h">
        <h2 id="practice-h" className="mb-5 text-2xl">Practice</h2>
        <LessonPractice lessonId={lesson.id} />
      </section>

      <p className="mt-10 text-sm text-muted">
        The recordings are a synthetic voice. <Link href="/turkish#audio" className="link">About the audio</Link>
      </p>
    </div>
  );
}
