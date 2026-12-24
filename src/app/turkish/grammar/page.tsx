import type { Metadata } from "next";
import { SuffixBuilder } from "@/components/turkish/suffix-builder";
import { SUFFIXES } from "@/content/turkish/morphology";
import { allomorphs, attach, surfaceOf } from "@/lib/turkish/morphology";
import type { Suffix } from "@/lib/turkish/types";

export const metadata: Metadata = {
  title: "Turkish suffixes and vowel harmony",
  description: `An interactive Turkish suffix builder and a table of the ${SUFFIXES.length} suffixes in the course: plural, possessive, cases, negation and tenses, with the vowel harmony rule behind every form.`,
};

/** Two examples per suffix: one front-vowel word, one back-vowel word. A person ending is shown on the past tense. */
function examples(suffix: Suffix): string[] {
  const stems = suffix.attachesTo === "noun" ? ["ev", "okul"] : ["gel", "oku"];
  const ids = suffix.slot === 50 ? ["PAST", suffix.id] : [suffix.id];
  return stems.map((stem) => surfaceOf(attach(stem, ids, SUFFIXES)));
}

const LETTERS = [
  { letter: "A", text: "is a or e. It is e after a front vowel (e, i, ö, ü) and a after a back vowel (a, ı, o, u)." },
  { letter: "I", text: "is ı, i, u or ü. It copies both features of the last vowel: front or back, rounded or not." },
  { letter: "D", text: "is d, or t after a voiceless consonant (f, s, t, k, ç, ş, h, p)." },
  { letter: "(y) (n)", text: "are buffer letters. They appear only after a vowel, to keep two vowels apart." },
  { letter: "(I)", text: "is a linking vowel. It appears only after a consonant." },
];

export default function TurkishGrammarPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="tr" className="bs text-xl italic text-muted">Ekler</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Suffixes</h1>
        <p className="mt-4 text-xl text-muted">
          Turkish says with suffixes what English says with separate words: plural, my, in, from, not, did, will. Each suffix has one job and they
          stack in a fixed order. The only thing that changes is the vowel, which matches the word it joins. That is vowel harmony.
        </p>
      </header>

      <section className="mt-10" aria-labelledby="builder-h">
        <h2 id="builder-h" className="mb-5 text-2xl">Suffix builder</h2>
        <SuffixBuilder />
      </section>

      <section className="mt-16 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" aria-labelledby="table-h">
        <div>
          <h2 id="table-h" className="text-2xl">The suffixes in this course</h2>
          <div className="panel mt-5 overflow-x-auto">
            <table className="gtable">
              <thead>
                <tr><th>Meaning</th><th>Suffix</th><th>Forms</th><th>Examples</th></tr>
              </thead>
              <tbody>
                {SUFFIXES.map((suffix) => (
                  <tr key={suffix.id}>
                    <td>{suffix.gloss}</td>
                    <td lang="tr" className="bs whitespace-nowrap text-lg font-semibold">-{suffix.template}</td>
                    <td lang="tr" className="bs">{allomorphs(suffix).map((form) => `-${form}`).join(", ")}</td>
                    <td lang="tr" className="bs">{examples(suffix).join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <h2 className="text-2xl">Reading a suffix</h2>
          <p className="mt-3 text-muted">The capital letters are the ones that change.</p>
          <dl className="mt-4 space-y-3">
            {LETTERS.map((item) => (
              <div key={item.letter} className="flex gap-3">
                <dt lang="tr" className="bs w-16 shrink-0 text-lg font-semibold text-river-deep">{item.letter}</dt>
                <dd className="text-[0.9675rem]">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
