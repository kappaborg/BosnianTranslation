import { Suspense } from "react";
import { PageSkeleton } from "@/components/page-skeleton";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReviewSession } from "@/components/learn/review-session";
import { nextInCourse, UNITS } from "@/content/course";
import { dialogues } from "@/content/dialogues";
import { TOPIC_BY_ID } from "@/content/grammar";
import { DECK_BY_ID } from "@/content/vocab";
import type { Exercise } from "@/lib/types";

export function generateStaticParams() {
  return UNITS.map((unit) => ({ unit: unit.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ unit: string }> }): Promise<Metadata> {
  const { unit: id } = await params;
  const unit = UNITS.find((item) => item.id === id);
  return unit ? { title: `Review: ${unit.title}`, description: `Mixed review of unit ${UNITS.indexOf(unit) + 1}, ${unit.title}.` } : {};
}

export default function ReviewPage({ params }: { params: Promise<{ unit: string }> }) {
  // The content depends on the URL, so it streams in behind a placeholder and
  // every link to this route can share one prefetched shell.
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ unit: string }> }) {
  const { unit: id } = await params;
  const unit = UNITS.find((item) => item.id === id);
  if (!unit) notFound();

  // Everything the unit taught: its grammar and dialogue exercises plus its words.
  const pool: Exercise[] = [];
  const words: [string, string][] = [];
  for (const lesson of unit.lessons) {
    if (lesson.kind === "grammar") pool.push(...(TOPIC_BY_ID.get(lesson.topic)?.exercises ?? []).filter((ex) => ex.t !== "match"));
    if (lesson.kind === "dialogue") pool.push(...(dialogues.find((d) => d.id === lesson.dialogue)?.exercises ?? []));
    if (lesson.kind === "vocab") words.push(...(DECK_BY_ID.get(lesson.deck)?.words ?? []).map((word): [string, string] => [word.bs, word.en]));
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 lg:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/learn" className="hover:text-river-deep hover:underline">Course</Link>
        <span className="mx-2" aria-hidden>/</span>
        <span>Unit {UNITS.indexOf(unit) + 1}</span>
      </nav>
      <header className="mt-4">
        <p lang="bs" className="bs text-xl italic text-muted">{unit.bsTitle}</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Review: {unit.title}</h1>
        <p className="mt-4 text-xl text-muted">{unit.goal}</p>
      </header>
      <div className="mt-8">
        <ReviewSession pool={pool} words={words} sessionKey={`review:${unit.id}`} next={nextInCourse(`review:${unit.id}`)} />
      </div>
    </div>
  );
}
