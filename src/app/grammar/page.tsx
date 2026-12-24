import { ArrowRight, Table2, TextCursorInput } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { DoneMark } from "@/components/done-mark";
import { GROUPS, TOPICS } from "@/content/grammar";
import { NOUNS } from "@/lib/nouns";
import { VERBS } from "@/lib/verbs";

export const metadata: Metadata = {
  title: "Bosnian grammar",
  description:
    "Bosnian grammar explained in plain English: present, past and future tense, the seven cases, gender, adjectives and word order, each with practice exercises.",
};

export default function GrammarPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Gramatika</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Grammar, one clear step at a time</h1>
        <p className="mt-4 text-xl text-muted">
          {TOPICS.length} lessons. Each one explains a single idea with tables and real sentences, then has you choose, fill in, build and
          translate until it sticks.
        </p>
      </header>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Link href="/grammar/verbs" className="panel group flex items-center gap-4 p-5 hover:border-river">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-river-tint text-river-deep"><TextCursorInput className="size-6" aria-hidden /></span>
          <span className="flex-1">
            <span className="block text-lg font-semibold">Verb conjugator</span>
            <span className="text-muted">{VERBS.length} verbs in the present, past and future, with a drill.</span>
          </span>
          <ArrowRight className="size-5 text-muted group-hover:text-river-deep" aria-hidden />
        </Link>
        <Link href="/grammar/nouns" className="panel group flex items-center gap-4 p-5 hover:border-river">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-lily-tint text-lily-ink"><Table2 className="size-6" aria-hidden /></span>
          <span className="flex-1">
            <span className="block text-lg font-semibold">Noun declension</span>
            <span className="text-muted">{NOUNS.length} model nouns through all seven cases, with a drill.</span>
          </span>
          <ArrowRight className="size-5 text-muted group-hover:text-river-deep" aria-hidden />
        </Link>
      </div>

      <div className="mt-14 space-y-14">
        {GROUPS.map((group) => {
          const topics = TOPICS.filter((topic) => topic.group === group.name);
          if (!topics.length) return null;
          return (
            <section key={group.name} className="grid gap-x-10 gap-y-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
              <div>
                <h2 className="text-2xl">{group.name}</h2>
                <p className="mt-2 text-muted">{group.blurb}</p>
              </div>
              <ul className="panel divide-y divide-line">
                {topics.map((topic) => (
                  <li key={topic.id}>
                    <Link href={`/grammar/${topic.id}`} className="group flex items-center gap-4 px-4 py-4 first:rounded-t-[1.125rem] last:rounded-b-[1.125rem] hover:bg-river-tint sm:px-5">
                      <DoneMark id={`grammar:${topic.id}`} />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-3">
                          <span className="text-lg font-semibold group-hover:text-river-deep">{topic.title}</span>
                          <span lang="bs" className="bs italic text-muted">{topic.bsTitle}</span>
                        </span>
                        <span className="mt-0.5 block text-[0.9675rem] text-muted">{topic.summary}</span>
                      </span>
                      <span className="level">{topic.level}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
