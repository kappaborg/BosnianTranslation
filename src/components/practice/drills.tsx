"use client";

import { useState } from "react";
import { ChipPicker, GeneratedDrill } from "@/components/exercise/drill";
import { caseDrill, conjugationDrill, tenseRewriteDrill, tenseTrainer, tenseTranslationDrill } from "@/lib/drills";
import { CASES, type CaseId } from "@/lib/nouns";
import { sample } from "@/lib/text";
import type { Exercise, Tense } from "@/lib/types";
import { getVerb } from "@/lib/verbs";

const TENSE_OPTIONS: { id: Tense; label: string; sub: string }[] = [
  { id: "present", label: "Present", sub: "prezent" },
  { id: "past", label: "Past", sub: "perfekt" },
  { id: "future", label: "Future", sub: "futur I" },
];

const LENGTHS = [
  { id: "8", label: "Short (8)" },
  { id: "12", label: "Standard (12)" },
  { id: "20", label: "Long (20)" },
];

function useLength(initial = "12") {
  const [length, setLength] = useState([initial]);
  return { count: Number(length[0]), length, setLength: (next: string[]) => setLength([next[next.length - 1]]) };
}

/** Ten questions on one verb across all three tenses. */
export function VerbDrill({ inf }: { inf: string }) {
  const verb = getVerb(inf);
  if (!verb) return null;
  return (
    <GeneratedDrill
      title={`Drill ${verb.inf}`}
      blurb="Ten questions across the present, past and future. New questions every time."
      sessionKey={`verb:${verb.inf}`}
      exit={{ href: "/grammar/verbs", label: "All verbs" }}
      make={() => conjugationDrill({ tenses: ["present", "past", "future"], count: 10, verbs: [verb] })}
    />
  );
}

/** Forms, rewriting and translation in the chosen tenses. */
export function TenseTrainer({ initial = ["present", "past", "future"] }: { initial?: Tense[] }) {
  const [tenses, setTenses] = useState<Tense[]>(initial);
  const [mode, setMode] = useState(["mixed"]);
  const { count, length, setLength } = useLength();
  const make = (): Exercise[] => {
    switch (mode[0]) {
      case "forms":
        return conjugationDrill({ tenses, count });
      case "rewrite":
        return tenseRewriteDrill({ from: ["present", "past", "future"], to: tenses, count });
      case "translate":
        return tenseTranslationDrill({ tenses, count });
      default:
        return tenseTrainer({ tenses, count });
    }
  };
  return (
    <GeneratedDrill
      title="Tense trainer"
      blurb="Pick the tenses you want to work on. Questions are generated fresh each time from the verb engine."
      sessionKey={`trainer:tenses:${[...tenses].sort().join("+")}`}
      exit={{ href: "/practice", label: "Back to practice" }}
      cta="Start training"
      make={make}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <ChipPicker label="Tenses" options={TENSE_OPTIONS} value={tenses} onChange={setTenses} />
        <ChipPicker
          label="Question type"
          options={[
            { id: "mixed", label: "Mixed" },
            { id: "forms", label: "Verb forms" },
            { id: "rewrite", label: "Rewrite the tense" },
            { id: "translate", label: "Translate" },
          ]}
          value={mode}
          onChange={(next) => setMode([next[next.length - 1]])}
        />
        <ChipPicker label="Length" options={LENGTHS} value={length} onChange={setLength} />
      </div>
    </GeneratedDrill>
  );
}

/** Put nouns into the chosen cases. */
export function CaseTrainer({ initial = ["acc", "gen", "loc"] }: { initial?: CaseId[] }) {
  const [cases, setCases] = useState<CaseId[]>(initial);
  const { count, length, setLength } = useLength();
  return (
    <GeneratedDrill
      title="Case trainer"
      blurb="Each sentence needs one case. You get the noun in its dictionary form and type the form the sentence calls for."
      sessionKey={`trainer:cases:${[...cases].sort().join("+")}`}
      exit={{ href: "/practice", label: "Back to practice" }}
      cta="Start training"
      make={() => caseDrill({ cases, count })}
    >
      <div className="grid gap-5">
        <ChipPicker
          label="Cases"
          options={CASES.map((c) => ({ id: c.id, label: c.name, sub: c.question }))}
          value={cases}
          onChange={setCases}
        />
        <ChipPicker label="Length" options={LENGTHS} value={length} onChange={setLength} />
      </div>
    </GeneratedDrill>
  );
}

/** A random set from a pool of written exercises (sentence building, translation). */
export function PoolDrill({
  pool,
  title,
  blurb,
  sessionKey,
}: {
  pool: Exercise[];
  title: string;
  blurb: string;
  sessionKey: string;
}) {
  const { count, length, setLength } = useLength();
  return (
    <GeneratedDrill
      title={title}
      blurb={blurb}
      sessionKey={sessionKey}
      exit={{ href: "/practice", label: "Back to practice" }}
      cta="Start"
      make={() => sample(pool, Math.min(count, pool.length))}
    >
      <ChipPicker label="Length" options={LENGTHS} value={length} onChange={setLength} />
    </GeneratedDrill>
  );
}
