/**
 * Recorded clips, as opposed to the browser's own voice (lib/speech.ts).
 * A clip lives in public/audio/<language>/ in two formats and two speeds:
 * <clip>.webm and <clip>.m4a, plus <clip>.slow.webm and <clip>.slow.m4a.
 */
import type { TargetLang } from "./types";

let extension: "webm" | "m4a" | null = null;
let current: HTMLAudioElement | null = null;

export function clipUrl(lang: TargetLang, clip: string, slow = false): string {
  extension ??= document.createElement("audio").canPlayType('audio/webm; codecs="opus"') ? "webm" : "m4a";
  return `/audio/${lang}/${clip}${slow ? ".slow" : ""}.${extension}`;
}

/** Play a clip, cutting off whichever clip was playing. Rejects if the browser refuses to play. */
export function playClip(lang: TargetLang, clip: string, slow = false): Promise<void> {
  current?.pause();
  current = new Audio(clipUrl(lang, clip, slow));
  return current.play();
}
