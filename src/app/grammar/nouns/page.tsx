import type { Metadata } from "next";
import Link from "next/link";
import { NounExplorer } from "@/components/grammar/noun-explorer";
import { CaseTrainer } from "@/components/practice/drills";
import { CASES, NOUNS } from "@/lib/nouns";

export const metadata: Metadata = {
  title: "Bosnian noun declension",
  description: `Full declension tables for ${NOUNS.length} model Bosnian nouns in all seven cases, singular and plural, with a case drill.`,
};

export default function NounsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/grammar" className="hover:text-river-deep hover:underline">Grammar</Link>
        <span className="mx-2" aria-hidden>/</span>
        <span>Noun declension</span>
      </nav>
      <header className="mt-4 max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Imenice i padeži</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Noun declension</h1>
        <p className="mt-4 text-xl text-muted">
          {NOUNS.length} model nouns, written out in every case. Learn one noun from each pattern and you can decline thousands like it.
        </p>
      </header>

      <section className="mt-10">
        <NounExplorer nouns={NOUNS} />
      </section>

      <section className="mt-16">
        <h2 className="text-2xl">What each case does</h2>
        <div className="panel relative mt-5 overflow-x-auto">
          <table className="gtable">
            <thead>
              <tr>
                <th scope="col">Case</th>
                <th scope="col">Answers the question</th>
                <th scope="col">Job</th>
                <th scope="col"><span className="sr-only">Lesson</span></th>
              </tr>
            </thead>
            <tbody>
              {CASES.map((c) => (
                <tr key={c.id}>
                  <td>
                    <span className="font-semibold text-ink">{c.name}</span>{" "}
                    <span lang="bs" className="bs italic">{c.bs}</span>
                  </td>
                  <td lang="bs" className="bs text-[1.1rem]">{c.question}</td>
                  <td>{c.use}</td>
                  <td className="text-right">
                    <Link href={c.id === "nom" ? "/grammar/cases-overview" : `/grammar/${c.name.toLowerCase()}`} className="link whitespace-nowrap text-[0.9375rem]">
                      Lesson
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16 max-w-3xl">
        <h2 className="mb-5 text-2xl">Train the cases</h2>
        <CaseTrainer />
      </section>
    </div>
  );
}
