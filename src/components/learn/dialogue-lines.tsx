"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { SpeakButton } from "@/components/speak-button";
import type { Dialogue } from "@/lib/types";

/** The lines of a dialogue. English can be hidden to read the Bosnian first. */
export function DialogueLines({ lines }: { lines: Dialogue["lines"] }) {
  const [showEnglish, setShowEnglish] = useState(true);
  const speakers = [...new Set(lines.map((line) => line.who))];
  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button type="button" className="btn btn-secondary btn-sm" aria-pressed={!showEnglish} onClick={() => setShowEnglish((value) => !value)}>
          {showEnglish ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
          {showEnglish ? "Hide the English" : "Show the English"}
        </button>
      </div>
      <ol className="space-y-3">
        {lines.map((line, index) => {
          const second = speakers.indexOf(line.who) % 2 === 1;
          return (
            <li key={index} className={`flex ${second ? "justify-end" : ""}`}>
              <div className={`max-w-[92%] rounded-2xl border px-4 py-3 sm:max-w-[80%] ${second ? "rounded-br-sm border-river/30 bg-river-tint" : "rounded-bl-sm border-line bg-surface"}`}>
                <p className="text-sm font-semibold text-muted">{line.who}</p>
                <div className="flex items-start gap-1">
                  <p lang="bs" className="bs flex-1 text-xl">{line.bs}</p>
                  <SpeakButton text={line.bs} className="-mr-2 -mt-1" />
                </div>
                {showEnglish && <p className="mt-0.5 text-[0.9675rem] text-muted">{line.en}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
