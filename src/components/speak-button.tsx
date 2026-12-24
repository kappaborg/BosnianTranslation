"use client";

import { Volume2 } from "lucide-react";
import { speak, useCanSpeak } from "@/lib/speech";

/** Reads Bosnian text aloud. Renders nothing when the browser has no suitable voice. */
export function SpeakButton({ text, className = "" }: { text: string; className?: string }) {
  const canSpeak = useCanSpeak();
  if (!canSpeak) return null;
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        event.preventDefault();
        speak(text);
      }}
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full text-river-deep hover:bg-river-tint ${className}`}
      aria-label={`Listen: ${text.replace(/[*{}]/g, "")}`}
    >
      <Volume2 className="size-5" aria-hidden />
    </button>
  );
}
