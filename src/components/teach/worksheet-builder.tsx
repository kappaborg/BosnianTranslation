"use client";

import { Printer, Shuffle } from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";
import { ChipPicker } from "@/components/exercise/drill";
import { displayChoice, modelOf } from "@/components/exercise/views";
import { caseDrill, conjugationDrill, tenseRewriteDrill } from "@/lib/drills";
import { canonical, hashString, seeded, shuffle, tokens } from "@/lib/text";
import type { Exercise, GrammarTopic, Tense } from "@/lib/types";

type TopicLite = Pick<GrammarTopic, "id" | "title" | "level" | "group" | "exercises">;
type Kind = Exercise["t"];

const SECTIONS: { kind: Kind; title: string }[] = [
  { kind: "choice", title: "Choose the correct answer." },
  { kind: "fill", title: "Fill in the missing word. The dictionary form is in brackets." },
  { kind: "build", title: "Put the words in the right order to make a sentence." },
  { kind: "translate", title: "Translate or rewrite." },
  { kind: "match", title: "Match the two columns." },
];

const strip = (text: string) => text.replace(/\*\*|[{}]/g, "");
const LETTERS = "abcdefgh";

function Line() {
  return <span className="mt-5 block border-b border-dotted border-black/60" aria-hidden />;
}

function Question({ ex, n }: { ex: Exercise; n: number }) {
  const num = <span className="w-7 shrink-0 font-semibold tabular-nums">{n}.</span>;
  switch (ex.t) {
    case "choice":
      return (
        <li className="avoid-break flex gap-1">
          {num}
          <div className="flex-1">
            <p>{strip(ex.q)}</p>
            {ex.bs && <p lang="bs" className="bs mt-0.5 text-[1.1em]">{ex.bs.replace("___", "__________")}</p>}
            <p className="mt-1 flex flex-wrap gap-x-6 gap-y-1">
              {ex.options.map((option, i) => (
                <span key={option} lang={ex.optLang === "en" ? undefined : "bs"} className={ex.optLang === "en" ? "" : "bs"}>
                  <span className="font-sans font-semibold">{LETTERS[i]})</span> {option}
                </span>
              ))}
            </p>
          </div>
        </li>
      );
    case "fill":
      return (
        <li className="avoid-break flex gap-1">
          {num}
          <div className="flex-1">
            <p lang="bs" className="bs text-[1.1em]">
              {ex.s.replace("___", "______________")} {ex.hint && <span className="font-sans text-[0.85em] italic">({ex.hint})</span>}
            </p>
            {ex.en && <p className="text-[0.9em] italic opacity-70">{ex.en}</p>}
          </div>
        </li>
      );
    case "build": {
      const words = shuffle(tokens(canonical(ex.a)).map((word, i) => (i === 0 ? word.toLowerCase() : word)), seeded(hashString(ex.a)));
      return (
        <li className="avoid-break flex gap-1">
          {num}
          <div className="flex-1">
            <p lang="bs" className="bs text-[1.1em]">{words.join("  /  ")}</p>
            <p className="text-[0.9em] italic opacity-70">{ex.en}</p>
            <Line />
          </div>
        </li>
      );
    }
    case "translate":
      return (
        <li className="avoid-break flex gap-1">
          {num}
          <div className="flex-1">
            {ex.label && <p className="text-[0.9em] italic opacity-70">{ex.label}</p>}
            {(ex.qLang ?? (ex.to === "bs" ? "en" : "bs")) === "bs" ? (
              <p>
                <span lang="bs" className="bs text-[1.1em]">{ex.q}</span>
                {!ex.label && <span className="text-[0.85em] italic opacity-70"> (into English)</span>}
              </p>
            ) : (
              <p>{ex.q} <span className="text-[0.85em] italic opacity-70">(into Bosnian)</span></p>
            )}
            <Line />
          </div>
        </li>
      );
    case "match": {
      const right = shuffle(ex.pairs.map((pair) => pair[1]), seeded(hashString(ex.pairs[0][0])));
      return (
        <li className="avoid-break flex gap-1">
          {num}
          <div className="grid flex-1 grid-cols-2 gap-x-10">
            <ol className="space-y-1">
              {ex.pairs.map((pair, i) => <li key={pair[0]} lang="bs" className="bs text-[1.1em]"><span className="font-sans">{i + 1}</span> ____ {pair[0]}</li>)}
            </ol>
            <ol className="space-y-1">
              {right.map((text, i) => <li key={text}><span className="font-semibold">{LETTERS[i]})</span> {text}</li>)}
            </ol>
          </div>
        </li>
      );
    }
  }
}

function keyOf(ex: Exercise): string {
  if (ex.t === "choice") return `${LETTERS[ex.a]}) ${ex.options[ex.a]}`;
  if (ex.t === "fill") return canonical(ex.a[0]);
  if (ex.t === "match") {
    const right = shuffle(ex.pairs.map((pair) => pair[1]), seeded(hashString(ex.pairs[0][0])));
    return ex.pairs.map((pair, i) => `${i + 1}${LETTERS[right.indexOf(pair[1])]}`).join(", ");
  }
  return modelOf(ex).text;
}

export function WorksheetBuilder({ topics, unitTopics }: { topics: TopicLite[]; unitTopics: Record<string, string[]> }) {
  // A lesson outline can link here with ?unit=u3 to preselect that unit's topics.
  const unitParam = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("unit"),
    () => null,
  );
  const [chosen, setChosen] = useState<string[] | null>(null);
  const selected = useMemo(
    () => chosen ?? (unitParam && unitTopics[unitParam]?.length ? unitTopics[unitParam] : ["present-tense"]),
    [chosen, unitParam, unitTopics],
  );
  const setSelected = (update: (current: string[]) => string[]) => setChosen(update(selected));
  const [kinds, setKinds] = useState<Kind[]>(["choice", "fill", "build", "translate"]);
  const [extras, setExtras] = useState<string[]>([]);
  const [count, setCount] = useState(["15"]);
  const [seed, setSeed] = useState(1);
  const [title, setTitle] = useState("");
  const [showKey, setShowKey] = useState(true);

  const sheet = useMemo(() => {
    const random = seeded(seed * 7919 + selected.join("").length);
    const total = Number(count[0]);
    const pool = topics.filter((topic) => selected.includes(topic.id)).flatMap((topic) => topic.exercises).filter((ex) => kinds.includes(ex.t));
    const generated: Exercise[] = [];
    const tenses = extras.filter((item): item is Tense => ["present", "past", "future"].includes(item));
    if (tenses.length) {
      generated.push(...conjugationDrill({ tenses, count: 4, random }).filter((ex) => ex.t === "fill"));
      generated.push(...tenseRewriteDrill({ from: ["present", "past", "future"], to: tenses, count: 3, random }));
    }
    if (extras.includes("cases")) generated.push(...caseDrill({ cases: ["acc", "gen", "dat", "ins", "loc"], count: 5, random }));
    const written = shuffle(pool, random).slice(0, Math.max(0, total - generated.length));
    // Choice questions print in the same shuffled order the site shows them in.
    const all = [...written, ...generated]
      .slice(0, total)
      .map((ex): Exercise => (ex.t === "choice" ? { ...ex, ...displayChoice(ex) } : ex));
    // Number the questions across sections up front.
    let number = 0;
    return SECTIONS.map((section) => ({
      ...section,
      items: all.filter((ex) => ex.t === section.kind).map((ex) => ({ ex, n: ++number })),
    })).filter((section) => section.items.length);
  }, [topics, selected, kinds, extras, count, seed]);

  const names = topics.filter((topic) => selected.includes(topic.id)).map((topic) => topic.title);
  const heading = title.trim() || (names.length ? names.join(", ") : "Bosnian practice");
  const groups = [...new Set(topics.map((topic) => topic.group))];
  const totalQuestions = sheet.reduce((sum, section) => sum + section.items.length, 0);

  return (
    <div id="worksheet" className="grid scroll-mt-24 gap-8 xl:grid-cols-[24rem_minmax(0,1fr)]">
      <div className="no-print space-y-6">
        <fieldset>
          <legend className="text-sm font-semibold text-muted">Topics</legend>
          <div className="panel mt-2 max-h-80 space-y-4 overflow-y-auto p-4">
            {groups.map((group) => (
              <div key={group}>
                <p className="text-sm font-semibold">{group}</p>
                <ul className="mt-1.5 space-y-1">
                  {topics.filter((topic) => topic.group === group).map((topic) => (
                    <li key={topic.id}>
                      <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1.5 py-1 hover:bg-river-tint">
                        <input
                          type="checkbox"
                          checked={selected.includes(topic.id)}
                          onChange={() => setSelected((current) => (current.includes(topic.id) ? current.filter((id) => id !== topic.id) : [...current, topic.id]))}
                          className="size-4.5 accent-[var(--river)]"
                        />
                        <span className="flex-1 text-[0.9675rem]">{topic.title}</span>
                        <span className="text-xs font-semibold text-muted">{topic.level}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </fieldset>

        <ChipPicker
          label="Question types"
          options={[
            { id: "choice", label: "Multiple choice" },
            { id: "fill", label: "Fill in" },
            { id: "build", label: "Word order" },
            { id: "translate", label: "Translation" },
            { id: "match", label: "Matching" },
          ]}
          value={kinds}
          onChange={setKinds}
        />

        <fieldset>
          <legend className="text-sm font-semibold text-muted">Add generated drills</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[
              { id: "present", label: "Present tense forms" },
              { id: "past", label: "Past tense forms" },
              { id: "future", label: "Future tense forms" },
              { id: "cases", label: "Case endings" },
            ].map((option) => {
              const on = extras.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setExtras((current) => (on ? current.filter((id) => id !== option.id) : [...current, option.id]))}
                  className={`rounded-xl border-[1.5px] px-3.5 py-2 text-[0.9675rem] font-medium ${on ? "border-river bg-river-tint text-river-deep" : "border-line bg-surface hover:border-river"}`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <ChipPicker
          label="Length"
          options={[{ id: "10", label: "10 questions" }, { id: "15", label: "15" }, { id: "20", label: "20" }, { id: "30", label: "30" }]}
          value={count}
          onChange={(next) => setCount([next[next.length - 1]])}
        />

        <label className="block">
          <span className="text-sm font-semibold text-muted">Title on the sheet (optional)</span>
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder={names.join(", ") || "Bosnian practice"} className="field mt-2" />
        </label>

        <label className="flex cursor-pointer items-center gap-2.5">
          <input type="checkbox" checked={showKey} onChange={() => setShowKey((value) => !value)} className="size-4.5 accent-[var(--river)]" />
          <span>Print the answer key on a separate page</span>
        </label>

        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={() => window.print()} disabled={!totalQuestions}>
            <Printer className="size-4" aria-hidden /> Print or save as PDF
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setSeed((value) => value + 1)}>
            <Shuffle className="size-4" aria-hidden /> Different questions
          </button>
        </div>
      </div>

      <div className="min-w-0">
        <p className="no-print mb-3 text-sm text-muted" aria-live="polite">
          Preview: {totalQuestions} {totalQuestions === 1 ? "question" : "questions"}. This is exactly what prints.
        </p>
        <div className="rounded-xl border border-line bg-white p-6 text-[15px] leading-relaxed text-black shadow-sm sm:p-10 print:border-0 print:p-0 print:shadow-none">
          <header className="border-b-2 border-black pb-3">
            <h2 className="text-2xl font-bold">{heading}</h2>
            <p className="mt-3 flex flex-wrap gap-x-10 gap-y-2 text-[0.95em]">
              <span>Name: ______________________________</span>
              <span>Date: ________________</span>
              <span>Score: ______ / {totalQuestions}</span>
            </p>
          </header>

          {totalQuestions === 0 ? (
            <p className="py-10 text-center opacity-70">Choose at least one topic or generated drill to fill the sheet.</p>
          ) : (
            sheet.map((section, index) => (
              <section key={section.kind} className="mt-6">
                <h3 className="font-bold">{"ABCDE"[index]}. {section.title}</h3>
                <ol className="mt-3 space-y-4">
                  {section.items.map(({ ex, n }) => <Question key={n} ex={ex} n={n} />)}
                </ol>
              </section>
            ))
          )}

          {showKey && totalQuestions > 0 && (
            <section className="print-break mt-10 border-t-2 border-black pt-4 print:mt-0 print:border-0 print:pt-0">
              <h2 className="text-xl font-bold">Answer key: {heading}</h2>
              <ol className="mt-3 columns-1 gap-x-10 space-y-1.5 sm:columns-2">
                {sheet.flatMap((section) => section.items).map(({ ex, n }) => (
                  <li key={n} className="avoid-break flex gap-1">
                    <span className="w-7 shrink-0 font-semibold tabular-nums">{n}.</span>
                    <span lang="bs" className="bs">{keyOf(ex)}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
