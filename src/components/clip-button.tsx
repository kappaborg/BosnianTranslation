"use client";

import { Snail, Volume2 } from "lucide-react";
import { useEffect, type MouseEvent } from "react";
import { useCourse } from "@/components/course-context";
import { playClip } from "@/lib/audio";

interface Props {
  /** The clip's name in public/audio/<language>/. */
  clip: string;
  /** What the clip says, for screen readers. */
  label: string;
  /** Start playing as soon as the button appears. Browsers allow this only after the learner has interacted with the page. */
  autoPlay?: boolean;
  /** "bar" is a pair of labelled buttons, for when listening is the task itself. */
  variant?: "icon" | "bar";
  className?: string;
}

/** Plays a recorded clip in the course's language, at normal speed or slowly. */
export function ClipButton({ clip, label, autoPlay = false, variant = "icon", className = "" }: Props) {
  const { id: lang } = useCourse();

  useEffect(() => {
    if (autoPlay) playClip(lang, clip).catch(() => {});
  }, [autoPlay, lang, clip]);

  const play = (slow: boolean) => (event: MouseEvent) => {
    event.stopPropagation();
    event.preventDefault();
    playClip(lang, clip, slow).catch(() => {});
  };

  if (variant === "bar") {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        <button type="button" className="btn btn-secondary" onClick={play(false)} aria-label={label}>
          <Volume2 className="size-5" aria-hidden /> Play
        </button>
        <button type="button" className="btn btn-quiet" onClick={play(true)} aria-label={`${label}, slowly`}>
          <Snail className="size-5" aria-hidden /> Slower
        </button>
      </div>
    );
  }

  const round = "inline-flex size-9 shrink-0 items-center justify-center rounded-full hover:bg-river-tint hover:text-river-deep";
  return (
    <span className={`inline-flex shrink-0 ${className}`}>
      <button type="button" className={`${round} text-river-deep`} onClick={play(false)} aria-label={`Listen: ${label}`}>
        <Volume2 className="size-5" aria-hidden />
      </button>
      <button type="button" className={`${round} text-muted`} onClick={play(true)} aria-label={`Listen slowly: ${label}`} title="Slower">
        <Snail className="size-5" aria-hidden />
      </button>
    </span>
  );
}
