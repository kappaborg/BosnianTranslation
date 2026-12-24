"use client";

import Link from "next/link";
import { dueWords, useHydrated, useProgress } from "@/lib/progress";

/** "7 of 20 started" with a bar, for the deck list. */
export function DeckProgress({ deckId, total }: { deckId: string; total: number }) {
  const progress = useProgress();
  const hydrated = useHydrated();
  const started = hydrated ? Object.keys(progress.srs).filter((key) => key.startsWith(`${deckId}:`)).length : 0;
  return (
    <span className="flex items-center gap-2.5">
      <span className="h-1.5 w-16 overflow-hidden rounded-full bg-sunken">
        <span className="block h-full rounded-full bg-river" style={{ width: `${Math.min(100, (started / total) * 100)}%` }} />
      </span>
      <span className="text-sm tabular-nums text-muted">{started}/{total}</span>
    </span>
  );
}

/** The call to review, shown when words are due. */
export function DueBanner() {
  const progress = useProgress();
  const hydrated = useHydrated();
  const due = hydrated ? dueWords(progress).length : 0;
  const tracked = hydrated ? Object.keys(progress.srs).length : 0;
  if (!tracked) {
    return (
      <p className="panel px-5 py-4 text-muted">
        Start any deck below. Words you learn come back for review after 1, 2, 4, 8, 16 and 32 days, just before you would forget them.
      </p>
    );
  }
  return (
    <div className={`panel flex flex-wrap items-center justify-between gap-4 px-5 py-4 ${due ? "!border-lily bg-lily-tint" : ""}`}>
      <p>
        {due ? (
          <><strong className="font-semibold">{due} {due === 1 ? "word is" : "words are"} due for review.</strong> A few minutes now keeps them for good.</>
        ) : (
          <>Nothing is due right now. You are tracking {tracked} {tracked === 1 ? "word" : "words"}.</>
        )}
      </p>
      {due > 0 && <Link href="/vocabulary/review" className="btn btn-primary btn-sm">Review now</Link>}
    </div>
  );
}
