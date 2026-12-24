"use client";

import { Volume2 } from "lucide-react";
import { useCourse } from "@/components/course-context";
import { speak, useCanSpeak } from "@/lib/speech";

/** Reads text in the course's language aloud. Renders nothing when the browser has no suitable voice. */
export function SpeakButton({ text, className = "" }: { text: string; className?: string }) {
  const { id: lang } = useCourse();
  const canSpeak = useCanSpeak(lang);
  if (!canSpeak) return null;
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        event.preventDefault();
        speak(text, lang);
      }}
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full text-river-deep hover:bg-river-tint ${className}`}
      aria-label={`Listen: ${text.replace(/[*{}]/g, "")}`}
    >
      <Volume2 className="size-5" aria-hidden />
    </button>
  );
}
