"use client";

import { Download, Flame, Trash2, Upload } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { ALL_LESSONS, lessonHref, lessonKey, LEVELS, UNITS } from "@/content/course";
import * as turkish from "@/content/turkish/course";
import { WORD_COUNT } from "@/content/vocab";
import { dayKey, dueWords, exportProgress, importProgress, learnedCount, resetProgress, setGoal, streak, trackedWords, useHydrated, useProgress } from "@/lib/progress";

const GOALS = [20, 50, 100, 150];
const WEEKS = 16;

export function ProgressDashboard() {
  const progress = useProgress();
  const hydrated = useHydrated();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  if (!hydrated) return <div className="panel h-96 animate-pulse" aria-busy />;

  const today = progress.days[dayKey()] ?? 0;
  const days = streak(progress);
  const lessonsDone = ALL_LESSONS.filter(({ lesson, unit }) => progress.done[lessonKey(lesson, unit.id)]).length;
  const upcoming = ALL_LESSONS.find(({ lesson, unit }) => !progress.done[lessonKey(lesson, unit.id)]);
  const tracked = trackedWords(progress).length;
  const due = dueWords(progress).length;
  const trLessonsDone = turkish.LESSONS.filter((lesson) => progress.done[turkish.lessonKey(lesson.id)]).length;
  const trUpcoming = turkish.LESSONS.find((lesson) => !progress.done[turkish.lessonKey(lesson.id)]);
  const trDue = dueWords(progress, "tr").length;
  const goalPct = Math.min(100, Math.round((today / progress.goal) * 100));

  // Activity grid: columns are weeks, rows are Monday to Sunday.
  const start = new Date();
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - (WEEKS - 1) * 7);
  const cells = Array.from({ length: WEEKS * 7 }, (_, i) => {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    const key = dayKey(date);
    return { key, xp: progress.days[key] ?? 0, future: date > new Date() };
  });
  const shade = (xp: number) => (xp === 0 ? "bg-sunken" : xp < progress.goal / 2 ? "bg-river/35" : xp < progress.goal ? "bg-river/65" : "bg-river");

  const download = () => {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bosanski-progress-${dayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-12">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Summary">
        <div className="panel p-5">
          <p className="flex items-center gap-2 text-muted"><Flame className={`size-5 ${days ? "fill-lily text-lily-ink" : ""}`} aria-hidden /> Streak</p>
          <p className="mt-2 text-4xl font-bold tabular-nums">{days} <span className="text-lg font-medium text-muted">{days === 1 ? "day" : "days"}</span></p>
        </div>
        <div className="panel p-5">
          <p className="text-muted">Points</p>
          <p className="mt-2 text-4xl font-bold tabular-nums">{progress.xp.toLocaleString("en")}</p>
        </div>
        <div className="panel p-5">
          <p className="text-muted">Bosnian lessons finished</p>
          <p className="mt-2 text-4xl font-bold tabular-nums">{lessonsDone} <span className="text-lg font-medium text-muted">of {ALL_LESSONS.length}</span></p>
        </div>
        <div className="panel p-5">
          <p className="text-muted">Bosnian words learned</p>
          <p className="mt-2 text-4xl font-bold tabular-nums">{learnedCount(progress)} <span className="text-lg font-medium text-muted">of {WORD_COUNT}</span></p>
          <p className="mt-1 text-sm text-muted">{tracked} started{due ? `, ${due} due` : ""}</p>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="text-xl">Today</h2>
          <p className="mt-1 text-muted">{today} of {progress.goal} points{today >= progress.goal ? ". Goal reached." : "."}</p>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-sunken" role="progressbar" aria-valuenow={goalPct} aria-valuemin={0} aria-valuemax={100} aria-label="Daily goal">
            <div className="h-full rounded-full bg-lily transition-[width]" style={{ width: `${goalPct}%` }} />
          </div>
          <fieldset className="mt-5">
            <legend className="text-sm font-semibold text-muted">Daily goal</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {GOALS.map((goal) => (
                <button
                  key={goal}
                  type="button"
                  aria-pressed={progress.goal === goal}
                  onClick={() => setGoal(goal)}
                  className={`rounded-xl border-[1.5px] px-3.5 py-1.5 font-medium ${progress.goal === goal ? "border-river bg-river-tint text-river-deep" : "border-line hover:border-river"}`}
                >
                  {goal} points
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted">One grammar practice is worth about 150 points; a reviewed word is worth 2.</p>
          </fieldset>
          <div className="mt-6 flex flex-wrap gap-3">
            {upcoming && <Link href={lessonHref(upcoming.lesson, upcoming.unit.id)} className="btn btn-primary">{lessonsDone ? "Continue" : "Start"}: {upcoming.lesson.title}</Link>}
            {due > 0 && <Link href="/vocabulary/review" className="btn btn-secondary">Review {due} {due === 1 ? "word" : "words"}</Link>}
          </div>
        </div>

        <div className="panel p-6">
          <h2 className="text-xl">Last {WEEKS} weeks</h2>
          <div className="mt-4 grid grid-flow-col grid-rows-7 justify-start gap-1" role="img" aria-label={`Activity over the last ${WEEKS} weeks`}>
            {cells.map((cell) => (
              <span key={cell.key} title={`${cell.key}: ${cell.xp} points`} className={`size-4 rounded-[4px] sm:size-5 ${cell.future ? "opacity-0" : shade(cell.xp)}`} />
            ))}
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted">
            Less <span className="size-3.5 rounded-[3px] bg-sunken" /><span className="size-3.5 rounded-[3px] bg-river/35" /><span className="size-3.5 rounded-[3px] bg-river/65" /><span className="size-3.5 rounded-[3px] bg-river" /> More
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl">The Bosnian course</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {LEVELS.map((level) => {
            const units = UNITS.filter((unit) => unit.level === level.id);
            return (
              <div key={level.id} className="panel p-5">
                <p className="flex items-center gap-3"><span className="level">{level.id}</span><span className="font-semibold">{level.name}</span></p>
                <ul className="mt-4 space-y-3">
                  {units.map((unit) => {
                    const done = unit.lessons.filter((lesson) => progress.done[lessonKey(lesson, unit.id)]).length;
                    return (
                      <li key={unit.id}>
                        <Link href={`/learn#${unit.id}`} className="group block">
                          <span className="flex items-baseline justify-between gap-3">
                            <span className="font-medium group-hover:text-river-deep">{unit.title}</span>
                            <span className="text-sm tabular-nums text-muted">{done}/{unit.lessons.length}</span>
                          </span>
                          <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-sunken">
                            <span className="block h-full rounded-full bg-river" style={{ width: `${(done / unit.lessons.length) * 100}%` }} />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section data-course="tr">
        <h2 className="text-2xl">The Turkish course</h2>
        <div className="panel mt-5 flex flex-wrap items-center gap-x-10 gap-y-4 border-l-4 !border-l-lily p-5">
          <p><span className="text-3xl font-bold tabular-nums">{trLessonsDone}</span> <span className="text-muted">of {turkish.LESSONS.length} lessons finished</span></p>
          <p><span className="text-3xl font-bold tabular-nums">{learnedCount(progress, "tr")}</span> <span className="text-muted">of {turkish.WORDS.length} words learned</span></p>
          <div className="ml-auto flex flex-wrap gap-3">
            {trDue > 0 && <Link href="/turkish/vocabulary/review" className="btn btn-secondary">Review {trDue} {trDue === 1 ? "word" : "words"}</Link>}
            {trUpcoming && (
              <Link href={turkish.lessonHref(trUpcoming.id)} className="btn btn-secondary">
                {trLessonsDone ? "Continue" : "Start"}: <span lang="tr" className="bs">{trUpcoming.trTitle}</span>
              </Link>
            )}
          </div>
        </div>
        <p className="mt-3 text-sm text-muted">Points, the streak and the daily goal above count both courses together.</p>
      </section>

      <section className="max-w-3xl">
        <h2 className="text-2xl">Your data</h2>
        <p className="mt-2 text-muted">
          Progress lives only in this browser. Download a backup to move it to another device or keep it safe before clearing your browser data.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn btn-secondary" onClick={download}><Download className="size-4" aria-hidden /> Download backup</button>
          <button type="button" className="btn btn-secondary" onClick={() => fileRef.current?.click()}><Upload className="size-4" aria-hidden /> Restore from backup</button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="sr-only"
            aria-label="Backup file"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              setMessage(importProgress(await file.text()) ? "Backup restored." : "That file is not a Bosanski backup. Nothing was changed.");
              event.target.value = "";
            }}
          />
          {confirmReset ? (
            <span className="flex flex-wrap items-center gap-2 rounded-xl bg-madder-tint px-3 py-1.5">
              <span className="text-madder">Erase all progress on this device?</span>
              <button type="button" className="btn btn-sm bg-madder text-surface" onClick={() => { resetProgress(); setConfirmReset(false); setMessage("Progress erased."); }}>Erase progress</button>
              <button type="button" className="btn btn-quiet btn-sm" onClick={() => setConfirmReset(false)}>Keep it</button>
            </span>
          ) : (
            <button type="button" className="btn btn-quiet text-madder" onClick={() => setConfirmReset(true)}><Trash2 className="size-4" aria-hidden /> Erase progress</button>
          )}
        </div>
        {message && <p className="mt-3 text-[0.9675rem]" role="status">{message}</p>}
      </section>
    </div>
  );
}
