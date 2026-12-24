import { PlacePhoto } from "@/components/place-photo";
import { ArrowRight, BookOpenText, Languages, MessagesSquare, PencilLine, Printer, Puzzle, Repeat2, Table2 } from "lucide-react";
import Link from "next/link";
import { ContinueButton } from "@/components/home/continue-card";
import { SentenceMachine } from "@/components/home/sentence-machine";
import { LEVELS, UNITS } from "@/content/course";
import { TOPICS } from "@/content/grammar";
import { places } from "@/content/places";
import { LESSONS as TURKISH_LESSONS } from "@/content/turkish/course";
import { WORD_COUNT } from "@/content/vocab";
import { NOUNS } from "@/lib/nouns";
import { VERBS } from "@/lib/verbs";

const TENSE_ROWS = [
  { href: "/grammar/present-tense", name: "Present", bs: "prezent", sample: "*Pišem* pismo.", en: "I am writing a letter." },
  { href: "/grammar/past-tense", name: "Past", bs: "perfekt", sample: "*Pisala sam* pismo.", en: "I was writing a letter." },
  { href: "/grammar/future-tense", name: "Future", bs: "futur I", sample: "*Pisat ću* pismo.", en: "I will write a letter." },
];

const PRACTICE = [
  { icon: Puzzle, title: "Build sentences", text: "Put word tiles in order. Wrong case endings sit in the bank as traps.", href: "/practice#build" },
  { icon: PencilLine, title: "Translate both ways", text: "Type full sentences. Missing diacritics are forgiven with a reminder; wrong endings are not.", href: "/practice#translate" },
  { icon: Repeat2, title: "Move between tenses", text: "Rewrite a present-tense sentence in the past or future, with new sentences every round.", href: "/practice#tenses" },
  { icon: Table2, title: "Drill the cases", text: "Each sentence calls for one case. You supply the form.", href: "/practice#cases" },
];

function Marked({ text }: { text: string }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return <>{parts.map((part, i) => (i % 2 ? <mark key={i} className="hl">{part}</mark> : part))}</>;
}

export default function HomePage() {
  const exerciseCount = TOPICS.reduce((sum, topic) => sum + topic.exercises.length, 0);

  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-x-14 gap-y-10 px-4 pb-6 pt-10 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pt-16">
        <div>
          <p lang="bs" className="bs text-xl italic text-muted">Dobro došli.</p>
          <h1 className="mt-3 text-[2.6rem] leading-[1.05] sm:text-6xl">Learn Bosnian properly, from first words to real conversations.</h1>
          <p className="mt-5 max-w-xl text-xl text-muted">
            A free, complete course. {TOPICS.length} grammar lessons, {VERBS.length} verbs in every tense, {WORD_COUNT} words on spaced repetition,
            and practice that makes you write and translate whole sentences.
          </p>
          <div className="mt-8">
            <ContinueButton />
          </div>
          <p className="mt-5 text-[0.9675rem] text-muted">No account needed. Your progress is saved in this browser.</p>
        </div>
        <div>
          <p className="mb-3 text-[0.9675rem] font-medium text-muted">Try it: move one sentence through time.</p>
          <SentenceMachine />
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6" aria-labelledby="course-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="course-h" className="text-3xl sm:text-4xl">One path, ten units</h2>
            <p className="mt-3 text-lg text-muted">
              Each unit mixes vocabulary, one or two grammar ideas, a dialogue and a review, so new words always arrive with the grammar that uses them.
            </p>
          </div>
          <Link href="/learn" className="btn btn-secondary">See the whole course <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {LEVELS.map((level) => (
            <div key={level.id} className="panel p-6">
              <p className="flex items-center gap-3">
                <span className="level">{level.id}</span>
                <span className="text-lg font-semibold">{level.name}</span>
              </p>
              <p className="mt-2 text-[0.9675rem] text-muted">{level.blurb}</p>
              <ol className="mt-5 space-y-4 border-l-2 border-line pl-5">
                {UNITS.filter((unit) => unit.level === level.id).map((unit) => (
                  <li key={unit.id} className="relative">
                    <span className="absolute -left-[1.72rem] top-1.5 size-3 rotate-45 border-2 border-river bg-surface" aria-hidden />
                    <Link href={`/learn#${unit.id}`} className="group block">
                      <span className="font-semibold group-hover:text-river-deep">{unit.title}</span>{" "}
                      <span lang="bs" className="bs italic text-muted">{unit.bsTitle}</span>
                      <span className="mt-0.5 block text-[0.9375rem] text-muted">{unit.goal}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6" aria-label="Turkish course" data-course="tr">
        <Link href="/turkish" className="panel group flex flex-wrap items-center gap-x-8 gap-y-4 border-l-4 !border-l-lily p-6 hover:border-river sm:p-7">
          <span className="min-w-0 flex-1 basis-80">
            <span lang="tr" className="bs text-lg italic text-muted">Türkçe de var.</span>
            <span className="mt-1 block text-2xl font-bold tracking-tight group-hover:text-river-deep">There is a Turkish course here too</span>
            <span className="mt-1.5 block text-muted">
              {TURKISH_LESSONS.length} beginner lessons with recorded audio, and a suffix builder that shows vowel harmony at work. Your points and streak carry across both courses.
            </span>
          </span>
          <span className="btn btn-secondary">Start Turkish <ArrowRight className="size-4" aria-hidden /></span>
        </Link>
      </section>

      <section className="mx-auto mt-24 grid max-w-7xl gap-x-14 gap-y-8 px-4 sm:px-6 lg:grid-cols-2" aria-labelledby="grammar-h">
        <div>
          <h2 id="grammar-h" className="text-3xl sm:text-4xl">Grammar you can see working</h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Every lesson explains one idea in plain English, shows it in tables and real sentences with the key form marked, then gives you{" "}
            {Math.round(exerciseCount / TOPICS.length)} or so exercises on exactly that idea.
          </p>
          <ul className="mt-6 space-y-3 text-[1.02rem]">
            <li className="flex gap-3"><BookOpenText className="mt-1 size-5 shrink-0 text-river" aria-hidden /> Tenses, gender, plural, all seven cases, aspect, word order and more.</li>
            <li className="flex gap-3"><Table2 className="mt-1 size-5 shrink-0 text-river" aria-hidden /> Live conjugation tables for {VERBS.length} verbs and full declension of {NOUNS.length} model nouns.</li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/grammar" className="btn btn-primary">Open the grammar</Link>
            <Link href="/grammar/verbs" className="btn btn-secondary">Verb conjugator</Link>
            <Link href="/grammar/nouns" className="btn btn-secondary">Noun declension</Link>
          </div>
        </div>
        <ul className="panel divide-y divide-line self-start">
          {TENSE_ROWS.map((row) => (
            <li key={row.href}>
              <Link href={row.href} className="group flex items-center gap-4 px-5 py-5 hover:bg-river-tint">
                <span className="w-24 shrink-0">
                  <span className="block font-semibold">{row.name}</span>
                  <span lang="bs" className="bs text-sm italic text-muted">{row.bs}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span lang="bs" className="bs block text-2xl"><Marked text={row.sample} /></span>
                  <span className="text-muted">{row.en}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-muted group-hover:text-river-deep" aria-hidden />
              </Link>
            </li>
          ))}
          <li>
            <Link href="/grammar/cases-overview" className="group flex items-center gap-4 px-5 py-5 hover:bg-river-tint">
              <span className="w-24 shrink-0">
                <span className="block font-semibold">Cases</span>
                <span lang="bs" className="bs text-sm italic text-muted">padeži</span>
              </span>
              <span className="min-w-0 flex-1">
                <span lang="bs" className="bs block text-2xl">
                  knjig<mark className="hl">a</mark>, knjig<mark className="hl">u</mark>, u knjiz<mark className="hl">i</mark>
                </span>
                <span className="text-muted">a book, (I read) a book, in a book</span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-muted group-hover:text-river-deep" aria-hidden />
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-24 border-y border-line bg-surface py-16" aria-labelledby="practice-h">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 id="practice-h" className="text-3xl sm:text-4xl">Practice that makes you produce Bosnian</h2>
            <p className="mt-3 text-lg text-muted">Recognising the right answer is the easy half. These four make you write it.</p>
          </div>
          <div className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICE.map((item) => (
              <Link key={item.title} href={item.href} className="group block">
                <item.icon className="size-7 text-river" aria-hidden />
                <h3 className="mt-3 text-xl group-hover:text-river-deep">{item.title}</h3>
                <p className="mt-1.5 text-[0.9675rem] text-muted">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3" aria-label="More tools">
        <Link href="/teach" className="panel group flex flex-col p-7 hover:border-river lg:col-span-1">
          <Printer className="size-7 text-river" aria-hidden />
          <h2 className="mt-4 text-2xl group-hover:text-river-deep">Teaching a class?</h2>
          <p className="mt-2 flex-1 text-muted">
            Build a printable worksheet on any grammar topic in a few clicks, with an answer key on its own page. Each unit also comes with a lesson outline.
          </p>
          <span className="mt-5 font-semibold text-river-deep">Make a worksheet</span>
        </Link>
        <Link href="/phrasebook" className="panel group flex flex-col p-7 hover:border-river">
          <MessagesSquare className="size-7 text-river" aria-hidden />
          <h2 className="mt-4 text-2xl group-hover:text-river-deep">Travelling next week?</h2>
          <p className="mt-2 flex-1 text-muted">The phrasebook has what you need at the café, the bus station and the market, ready to read out or play.</p>
          <span className="mt-5 font-semibold text-river-deep">Open the phrasebook</span>
        </Link>
        <Link href="/translator" className="panel group flex flex-col p-7 hover:border-river">
          <Languages className="size-7 text-river" aria-hidden />
          <h2 className="mt-4 text-2xl group-hover:text-river-deep">Need a quick translation?</h2>
          <p className="mt-2 flex-1 text-muted">Translate between Bosnian, English and other languages, then see which verb and noun forms the result contains.</p>
          <span className="mt-5 font-semibold text-river-deep">Open the translator</span>
        </Link>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6" aria-labelledby="explore-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="explore-h" className="text-3xl sm:text-4xl">The country behind the language</h2>
            <p className="mt-3 text-lg text-muted">Six places and six essays on history, food, music and literature, each with the words you will meet there.</p>
          </div>
          <Link href="/explore" className="btn btn-secondary">Explore Bosnia <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {places.slice(0, 6).map((place, index) => (
            <Link
              key={place.id}
              href={`/explore/places/${place.id}`}
              className={`group relative block aspect-[3/2] overflow-hidden rounded-2xl bg-sunken ${index === 0 ? "col-span-2 row-span-2 md:aspect-auto" : ""}`}
            >
              <PlacePhoto
                photo={place.images[0].photo}
                alt={place.images[0].alt}
                sizes={index === 0 ? "(min-width: 1280px) 830px, (min-width: 768px) 66vw, 100vw" : "(min-width: 1280px) 400px, (min-width: 768px) 33vw, 50vw"}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 text-white">
                <span lang="bs" className="bs block text-lg font-medium sm:text-xl">{place.bsName}</span>
                <span className="text-sm opacity-85">{place.town}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
