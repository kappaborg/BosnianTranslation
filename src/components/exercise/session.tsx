"use client";

import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ClipButton } from "@/components/clip-button";
import { useCourse } from "@/components/course-context";
import { Bs, Prose } from "@/components/markup";
import { SpeakButton } from "@/components/speak-button";
import { recordSession } from "@/lib/progress";
import type { Exercise } from "@/lib/types";
import { type Answer, ExerciseView, modelOf, promptOf, revealOf } from "./views";

interface Item {
  ex: Exercise;
  /** True when this is a second go at a question missed earlier. */
  retry: boolean;
  id: number;
}

interface Props {
  exercises: Exercise[];
  /** Progress key, e.g. "grammar:past-tense". Omit for free practice that is not tracked. */
  sessionKey?: string;
  title: string;
  /** Where "done" leads. */
  exit: { href: string; label: string };
  /** Optional next step offered on the summary screen. */
  next?: { href: string; label: string };
  /** Called to restart with a fresh set (for generated drills). Defaults to repeating the same set. */
  onRestart?: () => void;
  /** Called once per question with the first-try result (used to feed spaced repetition). */
  onFirstAnswer?: (ex: Exercise, ok: boolean) => void;
}

const XP_PER_ANSWER = 10;
const XP_FINISH = 10;

export function ExerciseSession({ exercises, sessionKey, title, exit, next, onRestart, onFirstAnswer }: Props) {
  const course = useCourse();
  const [queue, setQueue] = useState<Item[]>(() => exercises.map((ex, id) => ({ ex, retry: false, id })));
  const [pos, setPos] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [firstTry, setFirstTry] = useState<{ ex: Exercise; ok: boolean; given?: string }[]>([]);
  const [finished, setFinished] = useState(false);
  const continueRef = useRef<HTMLButtonElement>(null);
  const recorded = useRef(false);
  // Guards against a second answer arriving for the same question (a fast double tap).
  const answered = useRef(false);

  // Bring the session into view when it starts, clear of the sticky header.
  const rootRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = rootRef.current;
    if (el && el.getBoundingClientRect().top < 72) el.scrollIntoView({ block: "start" });
  }, []);

  const item = queue[pos];
  const total = exercises.length;
  const correct = firstTry.filter((result) => result.ok).length;

  const onAnswer = useCallback(
    (given: Answer) => {
      if (answered.current) return;
      answered.current = true;
      setAnswer(given);
      const current = queue[pos];
      if (!current.retry) {
        setFirstTry((results) => [...results, { ex: current.ex, ok: given.ok, given: given.given }]);
        onFirstAnswer?.(current.ex, given.ok);
      }
      if (!given.ok && !current.retry) {
        setQueue((items) => [...items, { ex: current.ex, retry: true, id: items.length }]);
      }
    },
    [queue, pos, onFirstAnswer],
  );

  useEffect(() => {
    if (answer) continueRef.current?.focus({ preventScroll: true });
  }, [answer]);

  const advance = () => {
    answered.current = false;
    setAnswer(null);
    if (pos + 1 >= queue.length) {
      setFinished(true);
      if (!recorded.current) {
        recorded.current = true;
        const score = total ? (correct / total) * 100 : 0;
        const xp = correct * XP_PER_ANSWER + XP_FINISH;
        if (sessionKey) recordSession(sessionKey, score, xp);
        else recordSession("practice:free", score, xp);
      }
    } else {
      setPos(pos + 1);
    }
  };

  const restart = () => {
    if (onRestart) return onRestart();
    setQueue(exercises.map((ex, id) => ({ ex, retry: false, id })));
    setPos(0);
    setAnswer(null);
    setFirstTry([]);
    setFinished(false);
    recorded.current = false;
    answered.current = false;
  };

  if (finished) {
    const missed = firstTry.filter((result) => !result.ok);
    const pct = total ? Math.round((correct / total) * 100) : 0;
    return (
      <section className="panel anim-pop mx-auto max-w-2xl p-6 sm:p-10" aria-live="polite">
        <p lang={course.id} className="bs text-4xl font-semibold sm:text-5xl">
          {pct === 100 ? course.say.perfect : pct >= 70 ? course.say.good : course.say.keepGoing}
        </p>
        <p className="mt-2 text-muted">
          {pct === 100 ? "Perfect: every answer right first time." : pct >= 70 ? "Well done." : "Keep going. The ones you missed are listed below."}
        </p>
        <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
          {[
            { label: "Right first time", value: `${correct} of ${total}` },
            { label: "Score", value: `${pct}%` },
            { label: "Points earned", value: `+${correct * XP_PER_ANSWER + XP_FINISH}` },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-sunken px-2 py-4">
              <dd className="text-2xl font-bold tabular-nums">{stat.value}</dd>
              <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>

        {missed.length > 0 && (
          <div className="mt-8">
            <h3 className="font-semibold">Worth another look</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {missed.map((result, index) => {
                const prompt = promptOf(result.ex, course.id);
                const model = modelOf(result.ex, course.id);
                return (
                  <li key={index} className="py-3">
                    <p className="text-sm text-muted">{prompt.lang !== "en" ? <span lang={prompt.lang} className="bs">{prompt.text}</span> : prompt.text}</p>
                    <p className="mt-0.5 font-medium">
                      {model.lang !== "en" ? <span lang={model.lang} className="bs text-lg">{model.text}</span> : model.text}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          {next && (
            <Link href={next.href} className="btn btn-primary">
              {next.label} <ArrowRight className="size-4" aria-hidden />
            </Link>
          )}
          <button type="button" className={`btn ${next ? "btn-secondary" : "btn-primary"}`} onClick={restart}>
            <RotateCcw className="size-4" aria-hidden /> Practise again
          </button>
          <Link href={exit.href} className="btn btn-secondary">{exit.label}</Link>
        </div>
      </section>
    );
  }

  if (!item) return null;
  const why = "why" in item.ex ? item.ex.why : undefined;
  // A recorded clip beats the browser's voice when the exercise has one.
  const clip = "audio" in item.ex ? item.ex.audio : undefined;

  return (
    <section ref={rootRef} className="mx-auto max-w-2xl scroll-mt-24" aria-label={title}>
      <div className="mb-5 flex items-center gap-4">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-sunken" role="progressbar" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={pos} aria-label="Progress">
          <div className="h-full rounded-full bg-river transition-[width] duration-300" style={{ width: `${(pos / queue.length) * 100}%` }} />
        </div>
        <span className="text-sm tabular-nums text-muted">{Math.min(pos + 1, queue.length)} / {queue.length}</span>
      </div>

      <div className="panel p-5 sm:p-8">
        {item.retry && <p className="mb-4 inline-flex rounded-md bg-lily-tint px-2 py-1 text-sm font-medium text-lily-ink">One more try at this one</p>}
        <ExerciseView key={item.id} ex={item.ex} locked={answer !== null} onAnswer={onAnswer} />

        {answer === null && item.ex.t !== "choice" && item.ex.t !== "match" && (
          <button
            type="button"
            className="mt-4 text-sm text-muted underline underline-offset-4 hover:text-ink"
            onClick={() => onAnswer(revealOf(item.ex, course.id))}
          >
            Show me the answer
          </button>
        )}
      </div>

      {answer && (
        <div
          role="status"
          className={`anim-pop mt-4 rounded-2xl border-[1.5px] p-5 sm:p-6 ${answer.ok ? "border-river bg-river-tint" : "border-madder bg-madder-tint"}`}
        >
          <div className="flex items-start gap-3">
            <span className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full ${answer.ok ? "bg-river text-on-river" : "bg-madder text-surface"}`} aria-hidden>
              {answer.ok ? <Check className="size-5" /> : <X className="size-5" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-lg font-semibold">
                <span lang={course.id} className="bs">{answer.ok ? course.say.correct : course.say.wrong}</span>{" "}
                <span className="text-base font-normal text-muted">{answer.ok ? "Correct" : "Not quite"}</span>
              </p>
              {answer.note === "diacritics" && (
                <p className="mt-1">Accepted, but watch the letters {course.letters.join(", ")}:</p>
              )}
              {answer.note === "typo" && <p className="mt-1">Accepted with a small typo. Model answer:</p>}
              {(!answer.ok || answer.note) && answer.model && (
                <p className="mt-1 flex items-center gap-1">
                  {!answer.note && <span className="text-muted">Answer:</span>}
                  {answer.modelLang !== "en" ? (
                    <>
                      <Bs lang={answer.modelLang} className="text-xl font-semibold">{answer.model}</Bs>
                      {clip ? <ClipButton clip={clip} label={answer.model} /> : <SpeakButton text={answer.model} />}
                    </>
                  ) : (
                    <span className="font-semibold">{answer.model}</span>
                  )}
                </p>
              )}
              {answer.parts && answer.parts.length > 1 && (
                <p className="mt-3 flex flex-wrap items-start gap-x-1.5 gap-y-2" aria-label="The word, piece by piece">
                  {answer.parts.map((part, index) => (
                    <span key={index} className="flex flex-col items-center">
                      <span lang={course.id} className={`bs rounded-md px-1.5 text-lg font-semibold ${part.ok ? "bg-surface" : "bg-madder text-surface"}`}>
                        {index > 0 && "-"}{part.text}
                      </span>
                      {part.label && <span className="mt-0.5 text-xs text-muted">{part.label}</span>}
                    </span>
                  ))}
                </p>
              )}
              {answer.tip && <p className="mt-2 text-[0.9675rem]">{answer.tip}</p>}
              {why && <p className="mt-2 text-[0.9675rem]"><Prose lang={course.id}>{why}</Prose></p>}
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button ref={continueRef} type="button" className="btn btn-primary" onClick={advance}>
              {pos + 1 >= queue.length ? "See results" : "Continue"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
