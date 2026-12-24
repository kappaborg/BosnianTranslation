import type { Metadata } from "next";
import Link from "next/link";
import { WorksheetBuilder } from "@/components/teach/worksheet-builder";
import { lessonHref, UNITS } from "@/content/course";
import { TOPICS } from "@/content/grammar";
import { writingPrompts } from "@/content/writing";

export const metadata: Metadata = {
  title: "For teachers: Bosnian worksheets and lesson outlines",
  description:
    "Build printable Bosnian worksheets with answer keys on any grammar topic, and use ready lesson outlines for ten units from A1 to B1.",
};

export default function TeachPage() {
  const topics = TOPICS.map(({ id, title, level, group, exercises }) => ({ id, title, level, group, exercises }));
  const unitTopics = Object.fromEntries(
    UNITS.map((unit) => [unit.id, unit.lessons.flatMap((lesson) => (lesson.kind === "grammar" ? [lesson.topic] : []))]),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="no-print max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Za nastavnike</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">For teachers</h1>
        <p className="mt-4 text-xl text-muted">
          Everything on this site is free to use in class. Build a worksheet in a minute, or follow the unit outlines for a ready course plan.
        </p>
      </header>

      <section className="mt-12">
        <h2 className="no-print mb-5 text-2xl">Worksheet builder</h2>
        <WorksheetBuilder topics={topics} unitTopics={unitTopics} />
      </section>

      <section className="no-print mt-20">
        <div className="max-w-3xl">
          <h2 className="text-2xl">Lesson outlines</h2>
          <p className="mt-2 text-muted">
            One outline per course unit, sized for a 90-minute class or two 45-minute ones. Each step links to the material to put on the board or hand out.
          </p>
        </div>
        <div className="mt-6 space-y-3">
          {UNITS.map((unit, index) => {
            const grammar = unit.lessons.filter((lesson) => lesson.kind === "grammar");
            const vocab = unit.lessons.filter((lesson) => lesson.kind === "vocab");
            const dialogue = unit.lessons.find((lesson) => lesson.kind === "dialogue");
            const writing = writingPrompts.find((prompt) => grammar.some((lesson) => lesson.kind === "grammar" && lesson.topic === prompt.focus.topic))
              ?? writingPrompts.find((prompt) => prompt.level === unit.level);
            const links = (lessons: typeof unit.lessons) =>
              lessons.map((lesson, i) => (
                <span key={lesson.id}>
                  {i > 0 && ", "}
                  <Link href={lessonHref(lesson, unit.id)} className="link">{lesson.title}</Link>
                </span>
              ));
            return (
              <details key={unit.id} className="panel group">
                <summary className="flex list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="level">{unit.level}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold">Unit {index + 1}: {unit.title} <span lang="bs" className="bs ml-1 font-normal italic text-muted">{unit.bsTitle}</span></span>
                    <span className="text-[0.9675rem] text-muted">{unit.goal}</span>
                  </span>
                  <span className="text-2xl leading-none text-muted transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <ol className="space-y-3 border-t border-line px-5 py-5">
                  {vocab.length > 0 && (
                    <li><strong className="font-semibold">Warm-up, 10 min.</strong> Introduce the words chorally from the deck pages, then have pairs test each other: {links(vocab)}.</li>
                  )}
                  {grammar.length > 0 && (
                    <li><strong className="font-semibold">Presentation, 20 min.</strong> Project the tables and examples and elicit the rule from the highlighted forms: {links(grammar)}.</li>
                  )}
                  {grammar.length > 0 && (
                    <li>
                      <strong className="font-semibold">Controlled practice, 20 min.</strong> Hand out a worksheet on this unit&rsquo;s grammar:{" "}
                      <Link href={`/teach?unit=${unit.id}#worksheet`} className="link">build it with these topics selected</Link>. Check answers in pairs before going through the key.
                    </li>
                  )}
                  {dialogue && (
                    <li><strong className="font-semibold">Dialogue, 15 min.</strong> Read {links([dialogue])} with the English hidden, then in roles; learners swap one detail and perform their version.</li>
                  )}
                  {writing && (
                    <li>
                      <strong className="font-semibold">Free production, 15 min.</strong> Writing task “{writing.title}” from the{" "}
                      <Link href="/practice#writing" className="link">writing section</Link>; learners exchange texts and use the checklist on each other&rsquo;s work.
                    </li>
                  )}
                  <li>
                    <strong className="font-semibold">Homework.</strong> The online{" "}
                    <Link href={`/learn/review/${unit.id}`} className="link">unit review</Link> and ten minutes of word review each day.
                  </li>
                </ol>
              </details>
            );
          })}
        </div>
      </section>
    </div>
  );
}
