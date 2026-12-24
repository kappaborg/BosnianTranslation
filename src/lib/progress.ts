"use client";

/**
 * Learner progress, kept in the browser (localStorage). No account needed.
 * The shape is versioned so it can later be synced to a backend.
 */
import { useSyncExternalStore } from "react";
import type { TargetLang } from "./types";

export interface SrsCard {
  /** Leitner box 1-6. */
  box: number;
  /** Timestamp (ms) when the card is next due. */
  due: number;
  seen: number;
}

export interface ProgressState {
  v: 1;
  xp: number;
  /** XP earned per local day, keyed YYYY-MM-DD. */
  days: Record<string, number>;
  /** Finished activities: "grammar:past-tense", "vocab:greetings", "dialogue:meeting", "review:u1"... */
  done: Record<string, { best: number; times: number; at: number }>;
  /** Spaced-repetition state per word, keyed "deck:word". */
  srs: Record<string, SrsCard>;
  /** Daily XP goal. */
  goal: number;
}

const KEY = "bosanski:progress:v1";
const EVENT = "bosanski:progress";
const EMPTY: ProgressState = { v: 1, xp: 0, days: {}, done: {}, srs: {}, goal: 50 };

let cache: ProgressState = EMPTY;
let cacheRaw: string | null = null;

function read(): ProgressState {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cache;
  }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(raw) as Partial<ProgressState>) : null;
    cache = parsed && parsed.v === 1 ? { ...EMPTY, ...parsed } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: ProgressState) {
  cache = next;
  cacheRaw = JSON.stringify(next);
  try {
    window.localStorage.setItem(KEY, cacheRaw);
  } catch {
    // Storage full or blocked: progress stays in memory for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** True once the component is running in the browser (progress is readable). */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function dayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addXp(amount: number) {
  if (amount <= 0) return;
  const state = read();
  const today = dayKey();
  write({ ...state, xp: state.xp + amount, days: { ...state.days, [today]: (state.days[today] ?? 0) + amount } });
}

/** Record a finished activity with a 0-100 score and award XP. */
export function recordSession(key: string, score: number, xp: number) {
  const state = read();
  const today = dayKey();
  const prev = state.done[key];
  write({
    ...state,
    xp: state.xp + xp,
    days: { ...state.days, [today]: (state.days[today] ?? 0) + xp },
    done: {
      ...state.done,
      [key]: { best: Math.max(prev?.best ?? 0, Math.round(score)), times: (prev?.times ?? 0) + 1, at: Date.now() },
    },
  });
}

const DAY = 86_400_000;
/** Days until the next review for each Leitner box. */
const INTERVALS = [0, 1, 2, 4, 8, 16, 32];

export function reviewWord(id: string, correct: boolean) {
  const state = read();
  const card = state.srs[id];
  const box = correct ? Math.min((card?.box ?? 0) + 1, 6) : 1;
  const due = correct ? Date.now() + INTERVALS[box] * DAY : Date.now() + 10 * 60_000;
  const today = dayKey();
  const xp = correct ? 2 : 0;
  write({
    ...state,
    xp: state.xp + xp,
    days: xp ? { ...state.days, [today]: (state.days[today] ?? 0) + xp } : state.days,
    srs: { ...state.srs, [id]: { box, due, seen: (card?.seen ?? 0) + 1 } },
  });
}

export function setGoal(goal: number) {
  write({ ...read(), goal });
}

export function resetProgress() {
  write(EMPTY);
}

export function exportProgress(): string {
  return JSON.stringify(read(), null, 2);
}

export function importProgress(json: string): boolean {
  try {
    const parsed = JSON.parse(json) as Partial<ProgressState>;
    if (parsed.v !== 1 || typeof parsed.xp !== "number") return false;
    write({ ...EMPTY, ...parsed });
    return true;
  } catch {
    return false;
  }
}

/** Consecutive days with XP, counting back from today (or yesterday if today is still empty). */
export function streak(state: ProgressState, now = new Date()): number {
  let count = 0;
  const cursor = new Date(now);
  if (!state.days[dayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
  while (state.days[dayKey(cursor)]) {
    count++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

/**
 * Both courses share one store, so points, the streak and the daily goal count
 * together. Turkish lessons and words are kept apart by a "tr:" prefix on their keys.
 */
export function inCourse(key: string, course: TargetLang): boolean {
  return key.startsWith("tr:") === (course === "tr");
}

/** The words a learner has started in one course. */
export function trackedWords(state: ProgressState, course: TargetLang = "bs"): string[] {
  return Object.keys(state.srs).filter((id) => inCourse(id, course));
}

/** Whether anything in one course has been finished. */
export function hasStarted(state: ProgressState, course: TargetLang = "bs"): boolean {
  return Object.keys(state.done).some((key) => inCourse(key, course));
}

export function dueWords(state: ProgressState, course: TargetLang = "bs", now = Date.now()): string[] {
  return Object.entries(state.srs)
    .filter(([id, card]) => inCourse(id, course) && card.due <= now)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id);
}

/** A word counts as learned from box 3 up (it has survived at least two spaced reviews). */
export function learnedCount(state: ProgressState, course: TargetLang = "bs"): number {
  return Object.entries(state.srs).filter(([id, card]) => inCourse(id, course) && card.box >= 3).length;
}
