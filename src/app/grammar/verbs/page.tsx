import type { Metadata } from "next";
import Link from "next/link";
import { VerbBrowser } from "@/components/grammar/verb-browser";
import { TenseTrainer } from "@/components/practice/drills";
import { VERBS } from "@/lib/verbs";

export const metadata: Metadata = {
  title: "Bosnian verb conjugator",
  description: `Conjugation tables for ${VERBS.length} common Bosnian verbs in the present, past and future tense, with negative forms and a drill for each verb.`,
};

export default function VerbsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/grammar" className="hover:text-river-deep hover:underline">Grammar</Link>
        <span className="mx-2" aria-hidden>/</span>
        <span>Verb conjugator</span>
      </nav>
      <header className="mt-4 max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Glagoli</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Verb conjugator</h1>
        <p className="mt-4 text-xl text-muted">
          {VERBS.length} everyday verbs, each in the present, past and future. Pick a verb for its full tables, or train the tenses below.
        </p>
      </header>

      <section className="mt-10">
        <VerbBrowser verbs={VERBS} />
      </section>

      <section className="mt-16 max-w-3xl">
        <h2 className="mb-5 text-2xl">Train the tenses</h2>
        <TenseTrainer />
      </section>
    </div>
  );
}
