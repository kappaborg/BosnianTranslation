"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { slug } from "@/lib/slug";
import { stripDiacritics } from "@/lib/text";
import { presentGroup, type Verb } from "@/lib/verbs";

const FILTERS = ["All", "-am", "-im", "-em", "irregular", "perfective"] as const;

/** Searchable list of every verb in the conjugator. */
export function VerbBrowser({ verbs }: { verbs: Verb[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const q = stripDiacritics(query.trim().toLowerCase());
  const shown = verbs.filter((verb) => {
    if (filter === "perfective" && verb.aspect !== "pf") return false;
    if (filter !== "All" && filter !== "perfective" && presentGroup(verb) !== filter) return false;
    if (!q) return true;
    return stripDiacritics(verb.inf).includes(q) || verb.en.toLowerCase().includes(q) || stripDiacritics(verb.p1).includes(q);
  });

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-60 flex-1">
          <span className="sr-only">Search verbs in Bosnian or English</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search: raditi, pišem, to drink…"
            className="field !pl-11"
          />
        </label>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter verbs">
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className={`rounded-full border-[1.5px] px-3.5 py-1.5 text-sm font-medium ${
                filter === name ? "border-river bg-river text-on-river" : "border-line bg-surface hover:border-river"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">{shown.length} {shown.length === 1 ? "verb" : "verbs"}</p>

      {shown.length === 0 ? (
        <p className="panel mt-3 p-6 text-muted">No verb matches “{query}”. Try the infinitive (raditi) or the English meaning (to work).</p>
      ) : (
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((verb) => (
            <li key={verb.inf}>
              <Link href={`/grammar/verbs/${slug(verb.inf)}`} className="panel group flex h-full items-baseline justify-between gap-3 px-4 py-3 hover:border-river">
                <span className="min-w-0">
                  <span lang="bs" className="bs block text-xl font-semibold group-hover:text-river-deep">{verb.inf}</span>
                  <span className="block truncate text-[0.9375rem] text-muted">{verb.en}</span>
                </span>
                <span lang="bs" className="bs shrink-0 text-muted">{verb.p1}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
