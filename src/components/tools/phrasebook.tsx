"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { SpeakButton } from "@/components/speak-button";
import { stripDiacritics } from "@/lib/text";
import type { PhraseGroup } from "@/lib/types";

/** The phrasebook with a search box that filters across every group. */
export function Phrasebook({ groups }: { groups: PhraseGroup[] }) {
  const [query, setQuery] = useState("");
  const q = stripDiacritics(query.trim().toLowerCase());
  const shown = groups
    .map((group) => ({
      ...group,
      phrases: q
        ? group.phrases.filter((phrase) => stripDiacritics(phrase.bs.toLowerCase()).includes(q) || phrase.en.toLowerCase().includes(q))
        : group.phrases,
    }))
    .filter((group) => group.phrases.length);

  return (
    <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="no-print lg:sticky lg:top-24 lg:self-start">
        <label className="relative block">
          <span className="sr-only">Search the phrasebook</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search phrases…" className="field !pl-11" />
        </label>
        <nav aria-label="Phrase groups" className="mt-4 hidden lg:block">
          <ul className="space-y-1">
            {groups.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`} className="block rounded-lg px-3 py-1.5 text-[0.9675rem] hover:bg-river-tint hover:text-river-deep">{group.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="min-w-0 space-y-12">
        {shown.length === 0 && (
          <p className="panel p-6 text-muted">No phrase matches “{query}”. Try a single word, in English or Bosnian.</p>
        )}
        {shown.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24">
            <h2 className="text-2xl">
              {group.title} <span lang="bs" className="bs ml-1 text-xl font-normal italic text-muted">{group.bsTitle}</span>
            </h2>
            <p className="mt-1 text-muted">{group.blurb}</p>
            <ul className="panel mt-4 divide-y divide-line">
              {group.phrases.map((phrase) => (
                <li key={phrase.bs} className="avoid-break flex items-start gap-2 px-4 py-3 sm:px-5">
                  <div className="min-w-0 flex-1">
                    <p lang="bs" className="bs text-xl font-medium">{phrase.bs}</p>
                    <p className="text-muted">
                      {phrase.en}
                      {phrase.note && <span className="ml-2 text-sm italic">({phrase.note})</span>}
                    </p>
                  </div>
                  <SpeakButton text={phrase.bs} className="no-print" />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
