"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { BestScore } from "@/components/done-mark";
import { SpecialKeys } from "@/components/exercise/special-keys";
import { PARAGRAPHS } from "@/content/turkish/typing";
import { recordSession } from "@/lib/progress";
import { stripTurkish } from "@/lib/text";
import type { TrParagraph } from "@/lib/turkish/types";

type Mark = "ok" | "soft" | "bad";

/** Exact is right; a slip of case or a missing Turkish letter (s for ş) is a soft miss; anything else is wrong. */
function judge(typed: string, expected: string): Mark {
  if (typed === expected) return "ok";
  const a = typed.toLocaleLowerCase("tr");
  const b = expected.toLocaleLowerCase("tr");
  return a === b || stripTurkish(a) === stripTurkish(b) ? "soft" : "bad";
}

const sentences = (text: string) => text.match(/[^.!?]+[.!?]+\s*|[^.!?]+$/g) ?? [text];

const COLOUR: Record<Mark | "next" | "todo", string> = {
  ok: "text-river-deep",
  soft: "text-lily-ink underline decoration-lily decoration-2 underline-offset-4",
  bad: "rounded bg-madder-tint text-madder",
  next: "border-b-[3px] border-lily text-ink",
  todo: "text-muted/60",
};

export const typingKey = (id: string) => `tr:typing:${id}`;
const XP = 20;

function Run({ paragraph }: { paragraph: TrParagraph }) {
  const target = paragraph.text;
  const [typed, setTyped] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [result, setResult] = useState<{ accuracy: number; seconds: number; wpm: number } | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const turkish = useMemo(() => sentences(target), [target]);
  const english = useMemo(() => sentences(paragraph.en), [paragraph.en]);
  // The sentence being typed; its translation is the one shown in full ink.
  let active = turkish.length - 1;
  for (let i = 0, end = 0; i < turkish.length; i++) {
    end += turkish[i].length;
    if (typed.length < end) {
      active = i;
      break;
    }
  }

  // Letters grouped into words (each keeps its trailing space) so lines only break between words.
  const words = useMemo(() => {
    const groups: { char: string; index: number }[][] = [[]];
    [...target].forEach((char, index) => {
      groups[groups.length - 1].push({ char, index });
      if (char === " ") groups.push([]);
    });
    return groups.filter((group) => group.length);
  }, [target]);

  const onInput = (value: string) => {
    if (result) return;
    const next = value.replace(/\n/g, " ").slice(0, target.length);
    const started = startedAt ?? (next ? performance.now() : null);
    setStartedAt(started);
    setTyped(next);
    if (next.length === target.length && started !== null) {
      const right = [...target].filter((char, i) => judge(next[i], char) === "ok").length;
      const seconds = Math.max(1, (performance.now() - started) / 1000);
      const accuracy = Math.round((right / target.length) * 100);
      setResult({ accuracy, seconds: Math.round(seconds), wpm: Math.round(target.length / 5 / (seconds / 60)) });
      recordSession(typingKey(paragraph.id), accuracy, XP);
    }
  };

  const again = () => {
    setTyped("");
    setStartedAt(null);
    setResult(null);
    inputRef.current?.focus();
  };

  return (
    <section className="panel mt-6 p-5 sm:p-8" aria-label={paragraph.title}>
      <p className="text-muted">
        Type the paragraph exactly as you see it. Turkish letters count: <span lang="tr" className="bs">ç</span> is not <span lang="tr" className="bs">c</span>.
      </p>
      <p lang="tr" aria-hidden className="bs mt-5 select-none text-2xl leading-relaxed sm:text-[1.7rem]" onClick={() => inputRef.current?.focus()}>
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block whitespace-pre">
            {word.map(({ char, index }) => {
              const state = index < typed.length ? judge(typed[index], char) : index === typed.length ? "next" : "todo";
              return <span key={index} className={COLOUR[state]}>{char}</span>;
            })}
          </span>
        ))}
      </p>
      <label className="mt-5 block">
        <span className="sr-only">Type the paragraph: {target}</span>
        <textarea
          ref={inputRef}
          value={typed}
          onChange={(event) => onInput(event.target.value)}
          readOnly={result !== null}
          rows={2}
          lang="tr"
          placeholder="Türkçe yazın…"
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          className="field bs resize-none !text-xl"
        />
      </label>
      {!result && <div className="mt-3"><SpecialKeys target={inputRef} onInsert={onInput} /></div>}
      <p className="mt-4">
        {english.length === turkish.length
          ? english.map((sentence, i) => <span key={i} className={i === active && !result ? "font-medium" : "text-muted"}>{sentence}</span>)
          : <span className="text-muted">{paragraph.en}</span>}
      </p>

      {result && (
        <div className="anim-pop mt-6 border-t border-line pt-5" role="status">
          <p lang="tr" className="bs text-3xl font-semibold">{result.accuracy === 100 ? "Mükemmel!" : "Aferin!"}</p>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Accuracy", value: `${result.accuracy}%` },
              { label: "Time", value: `${result.seconds}s` },
              { label: "Words a minute", value: result.wpm },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-sunken px-2 py-4">
                <dd className="text-2xl font-bold tabular-nums">{stat.value}</dd>
                <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
              </div>
            ))}
          </dl>
          <button type="button" className="btn btn-primary mt-5" onClick={again}>
            <RotateCcw className="size-4" aria-hidden /> Type it again
          </button>
        </div>
      )}
    </section>
  );
}

/** Copy-typing practice: one short paragraph per unit, marked letter by letter as you go. */
export function ParagraphTyping() {
  const [selected, setSelected] = useState(PARAGRAPHS[0].id);
  const paragraph = PARAGRAPHS.find((item) => item.id === selected) ?? PARAGRAPHS[0];
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Paragraphs">
        {PARAGRAPHS.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === selected}
            onClick={() => setSelected(item.id)}
            className={`rounded-xl border-[1.5px] px-3.5 py-1.5 font-medium ${item.id === selected ? "border-river bg-river-tint text-river-deep" : "border-line bg-surface hover:border-river"}`}
          >
            {index + 1}. {item.title}
          </button>
        ))}
      </div>
      <div className="mt-3"><BestScore id={typingKey(paragraph.id)} /></div>
      <Run key={paragraph.id} paragraph={paragraph} />
    </div>
  );
}
