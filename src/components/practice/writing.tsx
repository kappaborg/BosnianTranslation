"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SpecialKeys } from "@/components/exercise/special-keys";
import { SpeakButton } from "@/components/speak-button";
import type { WritingPrompt } from "@/content/writing";
import { addXp } from "@/lib/progress";

/** Guided free writing: write first, then compare with a model text and check your own work. */
export function WritingStudio({ prompts }: { prompts: WritingPrompt[] }) {
  const [selected, setSelected] = useState(prompts[0].id);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState<Record<string, boolean[]>>({});
  const ref = useRef<HTMLTextAreaElement>(null);

  const prompt = prompts.find((item) => item.id === selected) ?? prompts[0];
  const draft = drafts[prompt.id] ?? "";
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const isRevealed = revealed[prompt.id] ?? false;
  const ticks = checked[prompt.id] ?? prompt.checklist.map(() => false);

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <div role="group" aria-label="Writing tasks" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
        {prompts.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === selected}
            onClick={() => setSelected(item.id)}
            className={`flex shrink-0 items-center gap-3 rounded-xl border-[1.5px] px-3.5 py-2.5 text-left font-medium ${
              item.id === selected ? "border-river bg-river-tint text-river-deep" : "border-line bg-surface hover:border-river"
            }`}
          >
            <span className="level">{item.level}</span>
            {item.title}
          </button>
        ))}
      </div>

      <div key={prompt.id} className="min-w-0">
        <h3 className="text-2xl">{prompt.title}</h3>
        <p className="mt-2 max-w-prose text-lg">{prompt.task}</p>
        <p className="mt-2 text-[0.9675rem] text-muted">
          Practises <Link href={`/grammar/${prompt.focus.topic}`} className="link">{prompt.focus.label}</Link>.
        </p>

        <div className="mt-5">
          <p className="text-sm font-semibold text-muted">Useful to have</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {prompt.useful.map((chunk) => (
              <li key={chunk} lang="bs" className="bs rounded-lg bg-sunken px-3 py-1.5">{chunk}</li>
            ))}
          </ul>
        </div>

        <label className="mt-6 block">
          <span className="sr-only">Your text in Bosnian</span>
          <textarea
            ref={ref}
            value={draft}
            onChange={(event) => setDrafts((current) => ({ ...current, [prompt.id]: event.target.value }))}
            rows={6}
            lang="bs"
            spellCheck={false}
            placeholder="Pišite ovdje…"
            className="field bs !text-xl leading-relaxed"
          />
        </label>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <SpecialKeys target={ref} onInsert={(value) => setDrafts((current) => ({ ...current, [prompt.id]: value }))} />
          <span className="text-sm tabular-nums text-muted">{words} {words === 1 ? "word" : "words"}</span>
        </div>

        {!isRevealed ? (
          <div className="mt-6">
            <button
              type="button"
              className="btn btn-primary"
              disabled={words < 8}
              onClick={() => {
                setRevealed((current) => ({ ...current, [prompt.id]: true }));
                addXp(15);
              }}
            >
              Compare with a model text
            </button>
            {words < 8 && <p className="mt-2 text-sm text-muted">Write at least eight words first. The model is more useful once you have tried.</p>}
          </div>
        ) : (
          <div className="anim-pop mt-8 space-y-6">
            <section className="panel p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="text-lg font-semibold">One way to write it</h4>
                <SpeakButton text={prompt.model.bs} />
              </div>
              <p lang="bs" className="bs mt-3 whitespace-pre-line text-xl leading-relaxed">{prompt.model.bs}</p>
              <p className="mt-3 whitespace-pre-line text-muted">{prompt.model.en}</p>
            </section>
            <section>
              <h4 className="text-lg font-semibold">Check your own text</h4>
              <p className="mt-1 text-[0.9675rem] text-muted">Your text will differ from the model, and that is fine. Read it again against these points.</p>
              <ul className="mt-3 space-y-2">
                {prompt.checklist.map((item, index) => (
                  <li key={item}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                      <input
                        type="checkbox"
                        checked={ticks[index]}
                        onChange={() =>
                          setChecked((current) => ({ ...current, [prompt.id]: ticks.map((value, i) => (i === index ? !value : value)) }))
                        }
                        className="mt-1 size-5 accent-[var(--river)]"
                      />
                      <span>{item}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
