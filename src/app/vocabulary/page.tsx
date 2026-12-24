import type { Metadata } from "next";
import Link from "next/link";
import { DeckProgress, DueBanner } from "@/components/vocab/deck-progress";
import { LEVELS } from "@/content/course";
import { DECKS, WORD_COUNT } from "@/content/vocab";

export const metadata: Metadata = {
  title: "Bosnian vocabulary",
  description: `${WORD_COUNT} Bosnian words in ${DECKS.length} themed decks with example sentences, audio and spaced-repetition review.`,
};

export default function VocabularyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Rječnik</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Vocabulary</h1>
        <p className="mt-4 text-xl text-muted">
          {WORD_COUNT} words in {DECKS.length} decks, each with an example sentence. Learn six at a time and let spaced repetition bring them back.
        </p>
      </header>

      <div className="mt-8 max-w-3xl"><DueBanner /></div>

      <div className="mt-12 space-y-14">
        {LEVELS.map((level) => (
          <section key={level.id} aria-labelledby={`decks-${level.id}`}>
            <h2 id={`decks-${level.id}`} className="flex items-center gap-3 text-2xl">
              <span className="level">{level.id}</span> {level.name}
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DECKS.filter((deck) => deck.level === level.id).map((deck) => (
                <li key={deck.id}>
                  <Link href={`/vocabulary/${deck.id}`} className="panel group flex h-full flex-col p-5 hover:border-river">
                    <span lang="bs" className="bs text-2xl font-semibold group-hover:text-river-deep">{deck.bsTitle}</span>
                    <span className="font-medium">{deck.title}</span>
                    <span className="mt-1.5 flex-1 text-[0.9375rem] text-muted">{deck.blurb}</span>
                    <span className="mt-4"><DeckProgress deckId={deck.id} total={deck.words.length} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
