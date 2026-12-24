"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { HARMONY_RULES, STEMS, SUFFIXES } from "@/content/turkish/morphology";
import { attach, harmonyRule, surfaceOf } from "@/lib/turkish/morphology";
import type { Suffix } from "@/lib/turkish/types";

/** What each position in the word is for, in the order the suffixes stack. */
const SLOTS: Record<number, string> = { 10: "Number", 20: "Whose", 30: "Case", 35: "Negation", 40: "Tense", 50: "Person" };
const TENSE_SLOT = 40;
const PERSON_SLOT = 50;

const shortGloss = (suffix: Suffix) => suffix.gloss.split(" (")[0];

/** Pick a word, add suffixes, and watch each one change its vowels to fit. */
export function SuffixBuilder() {
  const [stemIndex, setStemIndex] = useState(1);
  const [picked, setPicked] = useState<string[]>([]);
  const stem = STEMS[stemIndex];

  const available = SUFFIXES.filter((suffix) => suffix.attachesTo === stem.type);
  const slots = [...new Set(available.map((suffix) => suffix.slot))].sort((a, b) => a - b);
  // Kept in slot order, which is the order they attach in.
  const chosen = available.filter((suffix) => picked.includes(suffix.id)).sort((a, b) => a.slot - b.slot);
  const hasTense = chosen.some((suffix) => suffix.slot === TENSE_SLOT);

  const word = attach(stem, chosen.map((suffix) => suffix.id), SUFFIXES);
  const lastSuffix = chosen[chosen.length - 1];
  const lastBase = word.stem + word.suffixes.slice(0, -1).map((suffix) => suffix.surface).join("");

  const toggle = (suffix: Suffix) => {
    setPicked((current) => {
      if (current.includes(suffix.id)) {
        // A person ending needs a tense to attach to.
        return current.filter((id) => id !== suffix.id && !(suffix.slot === TENSE_SLOT && SUFFIXES.find((item) => item.id === id)?.slot === PERSON_SLOT));
      }
      const sameSlot = new Set(SUFFIXES.filter((item) => item.slot === suffix.slot).map((item) => item.id));
      return [...current.filter((id) => !sameSlot.has(id)), suffix.id];
    });
  };

  const chooseStem = (index: number) => {
    if (STEMS[index].type !== stem.type) setPicked([]);
    setStemIndex(index);
  };

  return (
    <div className="panel p-5 sm:p-8">
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
        <div>
          <h3 className="text-lg">1. Pick a word</h3>
          {(["noun", "verb"] as const).map((type) => (
            <div key={type} className="mt-3">
              <p className="text-sm font-semibold text-muted">{type === "noun" ? "Nouns" : "Verbs"}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label={type === "noun" ? "Nouns" : "Verbs"}>
                {STEMS.map((item, index) =>
                  item.type === type ? (
                    <button
                      key={item.surface}
                      type="button"
                      lang="tr"
                      aria-pressed={index === stemIndex}
                      title={item.en}
                      onClick={() => chooseStem(index)}
                      className={`bs rounded-lg border-[1.5px] px-2.5 py-1 ${index === stemIndex ? "border-river bg-river-tint font-semibold text-river-deep" : "border-line bg-surface hover:border-river"}`}
                    >
                      {item.surface}{type === "verb" && <span className="text-muted">-</span>}
                    </button>
                  ) : null,
                )}
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg">2. Add suffixes</h3>
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setPicked([])} disabled={!picked.length}>
              <RotateCcw className="size-4" aria-hidden /> Clear
            </button>
          </div>
          {slots.map((slot) => (
            <div key={slot} className="mt-3">
              <p className="text-sm font-semibold text-muted">{SLOTS[slot]}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label={SLOTS[slot]}>
                {available
                  .filter((suffix) => suffix.slot === slot)
                  .map((suffix) => {
                    const on = picked.includes(suffix.id);
                    const blocked = slot === PERSON_SLOT && !hasTense;
                    return (
                      <button
                        key={suffix.id}
                        type="button"
                        aria-pressed={on}
                        disabled={blocked}
                        title={blocked ? "Choose a tense first" : suffix.gloss}
                        onClick={() => toggle(suffix)}
                        className={`rounded-lg border-[1.5px] px-2.5 py-1 text-left disabled:opacity-45 ${on ? "border-river bg-river-tint text-river-deep" : "border-line bg-surface hover:border-river"}`}
                      >
                        <span lang="tr" className="bs font-semibold">-{suffix.template}</span>{" "}
                        <span className="text-[0.9375rem] text-muted">{shortGloss(suffix)}</span>
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-sunken p-5 sm:p-7" aria-live="polite">
        <p className="text-sm font-semibold text-muted">The word</p>
        <p lang="tr" className="bs mt-1 break-words text-4xl font-semibold sm:text-5xl">
          {word.stem}
          {word.suffixes.map((suffix, index) => (
            <span key={`${suffix.id}${suffix.surface}`} className={`anim-pop inline-block ${index % 2 ? "text-lily-ink" : "text-river-deep"}`}>{suffix.surface}</span>
          ))}
        </p>
        <p className="mt-3 text-muted">
          <span lang="tr" className="bs text-ink">{word.stem}</span> <span className="text-sm">({stem.en})</span>
          {word.suffixes.map((suffix, index) => (
            <span key={suffix.id}>
              {" + "}
              <span lang="tr" className={`bs font-semibold ${index % 2 ? "text-lily-ink" : "text-river-deep"}`}>{suffix.surface}</span>{" "}
              <span className="text-sm">({shortGloss(chosen[index])})</span>
            </span>
          ))}
          {word.suffixes.length > 0 && <> = <span lang="tr" className="bs font-semibold text-ink">{surfaceOf(word)}</span></>}
        </p>
        {lastSuffix ? (
          <p className="mt-3">
            <strong className="font-semibold">Why <span lang="tr" className="bs">-{word.suffixes[word.suffixes.length - 1].surface}</span>?</strong>{" "}
            {HARMONY_RULES[harmonyRule(lastSuffix.harmony, lastBase)]}
            {word.stem !== stem.surface && <> The stem changes too: <span lang="tr" className="bs">{stem.surface}</span> becomes <span lang="tr" className="bs">{word.stem}</span> before this suffix.</>}
          </p>
        ) : (
          <p className="mt-3 text-muted">
            {stem.type === "verb" ? "On its own, a verb stem is a command: " : "No suffix yet: "}
            <span lang="tr" className="bs text-ink">{stem.surface}</span>{stem.type === "verb" ? "!" : "."} Add a suffix to see it adapt.
          </p>
        )}
      </div>
    </div>
  );
}
