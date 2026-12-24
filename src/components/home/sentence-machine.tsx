"use client";

import { useState } from "react";
import { SpeakButton } from "@/components/speak-button";
import { SENTENCE_BANK } from "@/lib/drills";
import type { Tense } from "@/lib/types";
import { getVerb, participle, phraseAfterPronoun, present } from "@/lib/verbs";

const SUBJECTS = [
  { bs: "Amra", en: "Amra", person: 2, gender: "f" as const, be: "is", third: true },
  { bs: "Emir", en: "Emir", person: 2, gender: "m" as const, be: "is", third: true },
  { bs: "Mi", en: "We", person: 3, gender: "m" as const, be: "are", third: false },
  { bs: "Oni", en: "They", person: 5, gender: "m" as const, be: "are", third: false },
];

const ACTIONS = ["piti", "čitati", "učiti", "putovati", "gledati"].map((inf) => SENTENCE_BANK.find((entry) => entry.verb === inf)!);

const TENSES: { id: Tense; label: string; bs: string }[] = [
  { id: "past", label: "Past", bs: "jučer" },
  { id: "present", label: "Present", bs: "danas" },
  { id: "future", label: "Future", bs: "sutra" },
];

/**
 * The hero: one sentence the visitor can move through time. It is driven by
 * the same verb engine as the lessons, so what it shows is always correct.
 */
export function SentenceMachine() {
  const [tense, setTense] = useState<Tense>("present");
  const [subjectIndex, setSubjectIndex] = useState(0);
  const [actionIndex, setActionIndex] = useState(0);

  const subject = SUBJECTS[subjectIndex];
  const action = ACTIONS[actionIndex];
  const verb = getVerb(action.verb)!;
  const phrase = phraseAfterPronoun(verb, tense, subject.person, subject.gender);
  const sentence = `${subject.bs} ${phrase} ${action.comp}.`;

  const [base, s, past, ing] = action.en;
  const english =
    tense === "present"
      ? `${subject.en} ${subject.be} ${ing} ${action.enComp}.`
      : tense === "past"
        ? `${subject.en} ${past} ${action.enComp}.`
        : `${subject.en} will ${base} ${action.enComp}.`;
  void s;

  const part = participle(verb);
  const partForm = subject.person >= 3 ? part.pl[0] : subject.gender === "f" ? part.sg[1] : part.sg[0];
  const how =
    tense === "present" ? (
      <>One word does the work. The ending of <b lang="bs" className="bs">{present(verb)[subject.person]}</b> already says who is acting.</>
    ) : tense === "past" ? (
      <>
        A short form of <i lang="bs" className="bs">biti</i> (to be) plus a participle. <b lang="bs" className="bs">{partForm}</b> ends in{" "}
        <b lang="bs" className="bs">{subject.person >= 3 ? "-li" : subject.gender === "f" ? "-la" : "-o"}</b> because it agrees with{" "}
        {subject.person >= 3 ? "a group" : subject.gender === "f" ? "a woman" : "a man"}.
      </>
    ) : (
      <>The little word <b lang="bs" className="bs">{phrase.split(" ")[0]}</b> plus the dictionary form <b lang="bs" className="bs">{verb.inf}</b>. Nothing else changes.</>
    );

  return (
    <div className="panel overflow-hidden shadow-[0_24px_60px_-30px_rgba(6,72,62,0.45)]">
      <div className="flex border-b border-line" role="group" aria-label="Tense">
        {TENSES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={tense === item.id}
            onClick={() => setTense(item.id)}
            className={`flex-1 border-b-[3px] px-2 py-3.5 text-center transition-colors ${
              tense === item.id ? "border-lily bg-river-tint text-river-deep" : "border-transparent text-muted hover:bg-sunken"
            }`}
          >
            <span className="block font-semibold">{item.label}</span>
            <span lang="bs" className="bs block text-sm italic">{item.bs}</span>
          </button>
        ))}
      </div>

      <div className="px-5 py-8 sm:px-9 sm:py-10">
        <div className="flex items-start gap-2" aria-live="polite">
          <p lang="bs" className="bs flex-1 text-[2.1rem] font-medium leading-[1.15] sm:text-[2.9rem]">
            {subject.bs} <mark key={`${tense}${phrase}`} className="hl anim-pop inline-block">{phrase}</mark> {action.comp}.
          </p>
          <SpeakButton text={sentence} className="mt-2" />
        </div>
        <p className="mt-3 text-xl text-muted">{english}</p>
        <p className="mt-6 border-l-[3px] border-lily pl-4 text-[0.9675rem] leading-relaxed">{how}</p>
      </div>

      <div className="grid gap-4 border-t border-line bg-sunken/60 px-5 py-4 sm:grid-cols-2 sm:px-9">
        <div role="group" aria-label="Who">
          <p className="text-sm font-semibold text-muted">Who</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {SUBJECTS.map((item, index) => (
              <button
                key={item.bs}
                type="button"
                lang="bs"
                aria-pressed={subjectIndex === index}
                onClick={() => setSubjectIndex(index)}
                className={`bs rounded-lg border-[1.5px] px-3 py-1 ${subjectIndex === index ? "border-river bg-river text-on-river" : "border-line bg-surface hover:border-river"}`}
              >
                {item.bs}
              </button>
            ))}
          </div>
        </div>
        <div role="group" aria-label="Does what">
          <p className="text-sm font-semibold text-muted">Does what</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {ACTIONS.map((item, index) => (
              <button
                key={item.verb}
                type="button"
                lang="bs"
                aria-pressed={actionIndex === index}
                onClick={() => setActionIndex(index)}
                className={`bs rounded-lg border-[1.5px] px-3 py-1 ${actionIndex === index ? "border-river bg-river text-on-river" : "border-line bg-surface hover:border-river"}`}
              >
                {item.verb}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
