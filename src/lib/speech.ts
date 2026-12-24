"use client";

/**
 * Text-to-speech through the browser. Bosnian voices are rare, so Croatian and
 * Serbian voices are accepted too (the three standards are mutually intelligible
 * and share pronunciation closely enough for a learner). With no such voice
 * installed, the listen buttons hide rather than mispronounce with an English voice.
 */
import { useSyncExternalStore } from "react";

const PREFERRED = ["bs", "hr", "sr"];

function findVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  for (const lang of PREFERRED) {
    const hit = voices.find((voice) => voice.lang.toLowerCase().startsWith(lang));
    if (hit) return hit;
  }
  return null;
}

function subscribe(onChange: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return () => {};
  window.speechSynthesis.addEventListener("voiceschanged", onChange);
  return () => window.speechSynthesis.removeEventListener("voiceschanged", onChange);
}

export function useCanSpeak(): boolean {
  return useSyncExternalStore(subscribe, () => findVoice() !== null, () => false);
}

export function speak(text: string, rate = 0.85) {
  const voice = findVoice();
  if (!voice) return;
  const clean = text.replace(/[*_{}]/g, "").replace(/___/g, " ");
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}
