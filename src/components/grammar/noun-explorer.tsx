"use client";

import { useState } from "react";
import { GENDER_LABEL, type Noun } from "@/lib/nouns";
import { DeclensionTable } from "./tables";

/** Pick a noun on the left, see all fourteen forms on the right. */
export function NounExplorer({ nouns }: { nouns: Noun[] }) {
  const [selected, setSelected] = useState(nouns[0].nom);
  const noun = nouns.find((item) => item.nom === selected) ?? nouns[0];
  const groups = (["m", "f", "n"] as const).map((gender) => ({ gender, items: nouns.filter((item) => item.gender === gender) }));

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <div className="space-y-5">
        {groups.map((group) => (
          <fieldset key={group.gender}>
            <legend className="text-sm font-semibold capitalize text-muted">{GENDER_LABEL[group.gender]}</legend>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <button
                  key={item.nom}
                  type="button"
                  lang="bs"
                  aria-pressed={item.nom === selected}
                  onClick={() => setSelected(item.nom)}
                  className={`bs rounded-lg border-[1.5px] px-3 py-1.5 text-lg ${
                    item.nom === selected ? "border-river bg-river text-on-river" : "border-line bg-surface hover:border-river"
                  }`}
                >
                  {item.nom}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div aria-live="polite">
        <p className="mb-3 text-sm text-muted">Pattern: <span className="font-medium text-ink">{noun.pattern}</span></p>
        <DeclensionTable noun={noun} />
      </div>
    </div>
  );
}
