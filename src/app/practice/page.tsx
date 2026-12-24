import type { Metadata } from "next";
import Link from "next/link";
import { CaseTrainer, PoolDrill, TenseTrainer } from "@/components/practice/drills";
import { WritingStudio } from "@/components/practice/writing";
import { dialogues } from "@/content/dialogues";
import { exercisePool } from "@/content/grammar";
import { writingPrompts } from "@/content/writing";

export const metadata: Metadata = {
  title: "Practise Bosnian",
  description:
    "Free Bosnian practice: build sentences from word tiles, translate in both directions, move sentences between present, past and future, drill the seven cases and write short texts.",
};

const SECTIONS = [
  { id: "tenses", label: "Tenses" },
  { id: "build", label: "Sentence builder" },
  { id: "translate", label: "Translation" },
  { id: "cases", label: "Cases" },
  { id: "writing", label: "Writing" },
];

export default function PracticePage() {
  const dialogueExercises = dialogues.flatMap((dialogue) => dialogue.exercises);
  const build = [...exercisePool("build"), ...dialogueExercises.filter((ex) => ex.t === "build")];
  const translate = [...exercisePool("translate"), ...dialogueExercises.filter((ex) => ex.t === "translate")];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Vježba</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Practice</h1>
        <p className="mt-4 text-xl text-muted">
          Five ways to work on your Bosnian without following the course. Everything here makes you produce the language, not just recognise it.
        </p>
      </header>

      <nav aria-label="Practice types" className="mt-8 flex flex-wrap gap-2">
        {SECTIONS.map((section) => (
          <a key={section.id} href={`#${section.id}`} className="rounded-full border-[1.5px] border-line bg-surface px-4 py-1.5 font-medium hover:border-river hover:text-river-deep">
            {section.label}
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-20">
        <section id="tenses" className="grid scroll-mt-24 gap-x-10 gap-y-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div>
            <h2 className="text-2xl">Present, past, future</h2>
            <p className="mt-2 text-muted">
              Conjugate, rewrite a sentence in another tense, and translate. Unsure of a form? Look it up in the{" "}
              <Link href="/grammar/verbs" className="link">verb conjugator</Link>.
            </p>
          </div>
          <div className="max-w-3xl"><TenseTrainer /></div>
        </section>

        <section id="build" className="grid scroll-mt-24 gap-x-10 gap-y-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div>
            <h2 className="text-2xl">Sentence builder</h2>
            <p className="mt-2 text-muted">Put the word tiles in the right order. A few tiles are traps: the right word in the wrong form.</p>
          </div>
          <div className="max-w-3xl">
            <PoolDrill
              pool={build}
              title="Build sentences"
              blurb={`A random set from ${build.length} sentences taken from every grammar lesson and dialogue.`}
              sessionKey="trainer:build"
            />
          </div>
        </section>

        <section id="translate" className="grid scroll-mt-24 gap-x-10 gap-y-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div>
            <h2 className="text-2xl">Translation</h2>
            <p className="mt-2 text-muted">Type whole sentences, English to Bosnian and back. Natural alternatives are accepted, including dropped pronouns.</p>
          </div>
          <div className="max-w-3xl">
            <PoolDrill
              pool={translate}
              title="Translate sentences"
              blurb={`A random set from ${translate.length} sentences, in both directions.`}
              sessionKey="trainer:translate"
            />
          </div>
        </section>

        <section id="cases" className="grid scroll-mt-24 gap-x-10 gap-y-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div>
            <h2 className="text-2xl">The seven cases</h2>
            <p className="mt-2 text-muted">
              Choose which cases to drill. The full tables are in <Link href="/grammar/nouns" className="link">noun declension</Link>.
            </p>
          </div>
          <div className="max-w-3xl"><CaseTrainer /></div>
        </section>

        <section id="writing" className="scroll-mt-24">
          <div className="max-w-3xl">
            <h2 className="text-2xl">Writing</h2>
            <p className="mt-2 text-muted">
              Write a few sentences of your own, then compare them with a model text and go through a short checklist. Eight tasks, from introducing yourself to comparing two cities.
            </p>
          </div>
          <div className="mt-6"><WritingStudio prompts={writingPrompts} /></div>
        </section>
      </div>
    </div>
  );
}
