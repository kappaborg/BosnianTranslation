import { ArrowRight, Blocks, Keyboard, Repeat2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { TurkishContinue } from "@/components/turkish/continue";
import { LESSONS, lessonsOf, UNITS, WORDS } from "@/content/turkish/course";
import { SUFFIXES } from "@/content/turkish/morphology";

export const metadata: Metadata = {
  title: "Learn Turkish: a free beginner course",
  description: `A free Turkish course for beginners: ${LESSONS.length} lessons with recorded audio, ${WORDS.length} words on spaced repetition, and a suffix builder that shows vowel harmony at work.`,
};

const WORD = [
  { text: "ev", label: "house" },
  { text: "ler", label: "plural" },
  { text: "imiz", label: "our" },
  { text: "den", label: "from" },
];

const TOOLS = [
  { icon: Blocks, href: "/turkish/grammar", title: "Build words from suffixes", text: `Pick a word, stack up to four of the ${SUFFIXES.length} suffixes on it and see why each one takes the vowel it does.`, cta: "Open the suffix builder" },
  { icon: Repeat2, href: "/turkish/vocabulary", title: "Keep the words you learn", text: "Every word you type correctly in a lesson comes back for review just before you would forget it.", cta: "See the vocabulary" },
  { icon: Keyboard, href: "/turkish/typing", title: "Get used to ç, ğ, ı, ö, ş, ü", text: "Copy a short paragraph from each unit. Every letter is marked as you type it.", cta: "Practise typing" },
];

export default function TurkishHomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-x-14 gap-y-10 px-4 pb-6 pt-10 sm:px-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:pt-16">
        <div>
          <p lang="tr" className="bs text-xl italic text-muted">Hoş geldiniz.</p>
          <h1 className="mt-3 text-[2.6rem] leading-[1.05] sm:text-6xl">Learn Turkish from the first hello, one suffix at a time.</h1>
          <p className="mt-5 max-w-xl text-xl text-muted">
            A free beginner course. {LESSONS.length} lessons, each with eight words, a short dialogue and practice you listen to and type,
            plus {WORDS.length} words on spaced repetition.
          </p>
          <div className="mt-8">
            <TurkishContinue />
          </div>
          <p className="mt-5 text-[0.9675rem] text-muted">
            No account needed. Your progress is saved in this browser, and your points and streak count together with the{" "}
            <Link href="/" className="link">Bosnian course</Link>.
          </p>
        </div>

        <figure className="panel p-6 sm:p-8">
          <figcaption className="text-[0.9675rem] font-medium text-muted">One Turkish word can be a whole English phrase.</figcaption>
          <p lang="tr" className="bs mt-4 text-4xl font-semibold sm:text-5xl">evlerimizden</p>
          <p className="mt-1 text-xl text-muted">from our houses</p>
          <div className="mt-6 flex flex-wrap gap-x-1.5 gap-y-3">
            {WORD.map((part, index) => (
              <span key={part.text} className="flex flex-col items-center">
                <span lang="tr" className={`bs rounded-lg px-2.5 py-1 text-2xl font-semibold ${index === 0 ? "bg-sunken" : index % 2 ? "bg-river-tint text-river-deep" : "bg-lily-tint text-lily-ink"}`}>
                  {index > 0 && "-"}{part.text}
                </span>
                <span className="mt-1 text-sm text-muted">{part.label}</span>
              </span>
            ))}
          </div>
          <p className="mt-6 text-muted">
            Each suffix changes its vowel to match the word it joins: <span lang="tr" className="bs text-ink">ev<strong>ler</strong></span>, but{" "}
            <span lang="tr" className="bs text-ink">okul<strong>lar</strong></span>. The course teaches that one habit from the first lesson.
          </p>
        </figure>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6" aria-labelledby="units-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="units-h" className="text-3xl sm:text-4xl">One path, {UNITS.length} units</h2>
            <p className="mt-3 text-lg text-muted">Every lesson follows the same order: meet the words, hear them in a dialogue, then listen, match and type.</p>
          </div>
          <Link href="/turkish/learn" className="btn btn-secondary">See the whole course <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {UNITS.map((unit, index) => {
            const lessons = lessonsOf(unit.id);
            return (
              <li key={unit.id}>
                <Link href={`/turkish/learn#${unit.id}`} className="panel group flex h-full flex-col p-5 hover:border-river">
                  <span className="flex items-center gap-2 text-sm font-semibold text-muted"><span className="level">{unit.level}</span> Unit {index + 1}</span>
                  <span className="mt-3 text-xl font-bold leading-tight group-hover:text-river-deep">{unit.title}</span>
                  <span className="mt-2 flex-1 text-[0.9375rem] text-muted">{unit.goal}</span>
                  <span className="mt-4 text-sm text-muted">{lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mx-auto mt-20 grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3" aria-label="Tools">
        {TOOLS.map((tool) => (
          <Link key={tool.href} href={tool.href} className="panel group flex flex-col p-7 hover:border-river">
            <tool.icon className="size-7 text-river" aria-hidden />
            <h2 className="mt-4 text-2xl group-hover:text-river-deep">{tool.title}</h2>
            <p className="mt-2 flex-1 text-muted">{tool.text}</p>
            <span className="mt-5 font-semibold text-river-deep">{tool.cta}</span>
          </Link>
        ))}
      </section>

      <section id="audio" className="mx-auto mt-20 max-w-3xl scroll-mt-24 px-4 sm:px-6" aria-labelledby="audio-h">
        <h2 id="audio-h" className="text-2xl">About the audio</h2>
        <p className="mt-3 text-muted">
          The recordings in this course are a synthetic voice, not a person. They were generated with the Piper “dfki” Turkish voice, which was trained
          on the MaryTTS DFKI-OT dataset (CC BY-NC-SA 4.0). The clips are shared under the same licence:{" "}
          <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" className="link" rel="license noopener">Creative Commons BY-NC-SA 4.0</a>.
          Every clip also has a slower reading.
        </p>
      </section>
    </>
  );
}
