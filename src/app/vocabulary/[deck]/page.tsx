import { Suspense } from "react";
import { PageSkeleton } from "@/components/page-skeleton";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SpeakButton } from "@/components/speak-button";
import { DeckLearner } from "@/components/vocab/deck-learner";
import { nextInCourse } from "@/content/course";
import { DECK_BY_ID, DECKS } from "@/content/vocab";
import { slug } from "@/lib/slug";
import { getVerb } from "@/lib/verbs";

export function generateStaticParams() {
  return DECKS.map((deck) => ({ deck: deck.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ deck: string }> }): Promise<Metadata> {
  const { deck: id } = await params;
  const deck = DECK_BY_ID.get(id);
  if (!deck) return {};
  return { title: `${deck.title} (${deck.bsTitle}): Bosnian vocabulary`, description: `${deck.blurb} ${deck.words.length} words with examples.` };
}

const GENDER = { m: "m", f: "f", n: "n" } as const;

export default function DeckPage({ params }: { params: Promise<{ deck: string }> }) {
  // The content depends on the URL, so it streams in behind a placeholder and
  // every link to this route can share one prefetched shell.
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ deck: string }> }) {
  const { deck: id } = await params;
  const deck = DECK_BY_ID.get(id);
  if (!deck) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/vocabulary" className="hover:text-river-deep hover:underline">Vocabulary</Link>
        <span className="mx-2" aria-hidden>/</span>
        <span>{deck.title}</span>
      </nav>
      <header className="mt-4 max-w-3xl">
        <p className="flex items-center gap-3">
          <span className="level">{deck.level}</span>
          <span className="text-muted">{deck.words.length} words</span>
        </p>
        <h1 lang="bs" className="bs mt-3 !text-5xl font-semibold sm:!text-6xl">{deck.bsTitle}</h1>
        <p className="mt-2 text-2xl">{deck.title}</p>
        <p className="mt-3 text-lg text-muted">{deck.blurb}</p>
      </header>

      <section className="mt-8"><DeckLearner deck={deck} next={nextInCourse(`vocab:${deck.id}`)} /></section>

      <section className="mt-12">
        <h2 className="text-2xl">All the words</h2>
        <ul className="panel mt-4 divide-y divide-line">
          {deck.words.map((word) => {
            const verb = getVerb(word.bs);
            return (
              <li key={word.bs} className="grid items-start gap-x-6 gap-y-1 px-4 py-3.5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:px-5">
                <div className="flex items-start gap-1">
                  <div className="min-w-0 flex-1">
                    <p>
                      <span lang="bs" className="bs text-xl font-semibold">{word.bs}</span>
                      {word.g && <sup className="ml-1 text-xs text-muted" title={{ m: "masculine", f: "feminine", n: "neuter" }[word.g]}>{GENDER[word.g]}</sup>}
                    </p>
                    <p className="text-muted">{word.en}</p>
                    {word.note && <p lang={verb ? "bs" : undefined} className={`text-sm text-muted ${verb ? "bs italic" : ""}`}>{word.note}</p>}
                    {verb && <Link href={`/grammar/verbs/${slug(verb.inf)}`} className="link text-sm">Full conjugation</Link>}
                  </div>
                  <SpeakButton text={word.bs} />
                </div>
                {word.ex && (
                  <div className="sm:pt-0.5">
                    <p lang="bs" className="bs text-[1.1rem]">{word.ex[0]}</p>
                    <p className="text-[0.9375rem] text-muted">{word.ex[1]}</p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
