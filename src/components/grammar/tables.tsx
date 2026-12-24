import { CASES, GENDER_LABEL, type Noun } from "@/lib/nouns";
import type { Tense } from "@/lib/types";
import { conjugate, presentGroup, TENSE_LABEL, type Verb } from "@/lib/verbs";

const GENDER_TAG = ["m", "f", "n"];

/** One tense of one verb. Past forms are listed per gender. */
export function ConjugationTable({
  verb,
  tense,
  negative = false,
  caption = "full",
}: {
  verb: Verb;
  tense: Tense;
  negative?: boolean;
  /** "full" names the verb; "tense" shows only the tense (for pages already about one verb). */
  caption?: "full" | "tense";
}) {
  const rows = conjugate(verb, tense, negative);
  const showSecond = tense !== "present" || verb.refl;
  return (
    <div className="panel avoid-break relative overflow-x-auto">
      <table className="gtable">
        {caption === "tense" ? (
          <caption className="border-b border-line px-4 py-3 text-left">
            <span className="text-xl font-semibold">{TENSE_LABEL[tense].en}</span>
            <span lang="bs" className="bs ml-2 italic text-muted">{TENSE_LABEL[tense].bs}</span>
          </caption>
        ) : (
          <caption className="border-b border-line px-4 py-3 text-left">
            <span lang="bs" className="bs text-xl font-semibold">{verb.inf}</span>
            <span className="ml-2 text-muted">{verb.en}</span>
            <span className="ml-3 whitespace-nowrap text-sm text-muted">
              {TENSE_LABEL[tense].en}{negative ? ", negative" : ""}
              {tense === "present" && !negative ? ` (${presentGroup(verb)})` : ""}
            </span>
          </caption>
        )}
        <thead>
          <tr>
            <th scope="col">Person</th>
            <th scope="col">{showSecond ? "Verb first" : "Form"}</th>
            {showSecond && <th scope="col">After a subject</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.person}>
              <td lang="bs" className="bs whitespace-nowrap">{row.pronoun}</td>
              <td>
                {row.forms.map((form, i) => (
                  <div key={i} lang="bs" className="bs whitespace-nowrap text-[1.15rem] font-medium">
                    {form}
                    {row.forms.length > 1 && <sup className="ml-1 font-sans text-xs font-normal text-muted">{GENDER_TAG[i]}</sup>}
                  </div>
                ))}
              </td>
              {showSecond && (
                <td>
                  {row.afterPronoun.map((form, i) => (
                    <div key={i} lang="bs" className="bs whitespace-nowrap text-[1.15rem] text-muted">
                      <span className="opacity-60">{row.pronoun.split(" / ")[Math.min(i, row.pronoun.split(" / ").length - 1)]} </span>
                      <span className="text-ink">{form}</span>
                    </div>
                  ))}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** All seven cases of one noun, singular and plural. */
export function DeclensionTable({ noun, caption = true }: { noun: Noun; caption?: boolean }) {
  return (
    <div className="panel avoid-break relative overflow-x-auto">
      <table className="gtable">
        {caption && (
          <caption className="border-b border-line px-4 py-3 text-left">
            <span lang="bs" className="bs text-xl font-semibold">{noun.nom}</span>
            <span className="ml-2 text-muted">{noun.en}</span>
            <span className="ml-3 text-sm text-muted">{GENDER_LABEL[noun.gender]}</span>
          </caption>
        )}
        <thead>
          <tr>
            <th scope="col">Case</th>
            <th scope="col">Singular</th>
            <th scope="col">Plural</th>
          </tr>
        </thead>
        <tbody>
          {CASES.map((c, i) => (
            <tr key={c.id}>
              <td>
                <span className="font-medium text-ink">{c.name}</span>
                <span lang="bs" className="bs ml-2 hidden text-sm italic sm:inline">{c.question}</span>
              </td>
              <td lang="bs" className="bs text-[1.15rem] font-medium">{noun.sg[i]}</td>
              <td lang="bs" className="bs text-[1.15rem] font-medium">{noun.pl[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {noun.note && <p className="border-t border-line px-4 py-3 text-[0.9375rem] text-muted">{noun.note}</p>}
    </div>
  );
}
