"use client";

import { GeneratedDrill } from "@/components/exercise/drill";
import { sample, shuffle } from "@/lib/text";
import type { Exercise } from "@/lib/types";

/** A mixed review: 12 grammar and dialogue questions plus two rounds of word matching. */
export function ReviewSession({
  pool,
  words,
  sessionKey,
  next,
}: {
  pool: Exercise[];
  words: [string, string][];
  sessionKey: string;
  next?: { href: string; label: string };
}) {
  const make = (): Exercise[] => {
    const picked: Exercise[] = sample(pool, Math.min(12, pool.length));
    const matchWords = sample(words, Math.min(10, words.length));
    for (let i = 0; i + 5 <= matchWords.length; i += 5) {
      picked.push({ t: "match", pairs: matchWords.slice(i, i + 5) });
    }
    return shuffle(picked);
  };
  return (
    <div>
      <GeneratedDrill
        title="Mixed review"
        blurb="About fifteen questions drawn from everything in this unit. A different mix each time."
        sessionKey={sessionKey}
        exit={next ?? { href: "/learn", label: "Back to the course" }}
        cta="Start the review"
        make={make}
      />
    </div>
  );
}
