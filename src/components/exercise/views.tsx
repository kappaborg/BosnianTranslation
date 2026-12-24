"use client";

import { Check, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ClipButton } from "@/components/clip-button";
import { useCourse } from "@/components/course-context";
import { Bs, Prose } from "@/components/markup";
import { canonical, checkAnswer, hashString, isProperNoun, seeded, shuffle, tokens } from "@/lib/text";
import type { Exercise, Lang, TargetLang } from "@/lib/types";
import { ListenView, wordParts } from "./listen";
import { SpecialKeys } from "./special-keys";

export interface Answer {
  ok: boolean;
  /** The correct answer, shown in the feedback bar. */
  model: string;
  /** The language of `model`. Anything but English gets the serif and a listen button. */
  modelLang: Lang;
  note?: "diacritics" | "typo";
  /** What the learner gave, for the end-of-session review. */
  given?: string;
  /** The answer cut into its pieces (a stem and its suffixes), each with a short label. */
  parts?: { text: string; label?: string; ok: boolean }[];
  /** The rule behind the first piece that went wrong. */
  tip?: string;
}

interface ViewProps<T extends Exercise["t"]> {
  ex: Extract<Exercise, { t: T }>;
  locked: boolean;
  onAnswer: (answer: Answer) => void;
}

function Gap() {
  return <span className="mx-1 inline-block w-16 translate-y-0.5 border-b-2 border-ink/50" aria-label="blank" />;
}

function BsWithGap({ text, className = "" }: { text: string; className?: string }) {
  const course = useCourse();
  const [before, after] = text.split("___");
  return (
    <p lang={course.id} className={`bs ${className}`}>
      {before}
      {after !== undefined && <Gap />}
      {after}
    </p>
  );
}

/**
 * The order in which a choice exercise shows its options. Content files list the
 * right answer wherever is convenient (often first), so the display order is
 * shuffled, with a seed taken from the question itself: the same question always
 * looks the same, on the server, in the browser and on a printed worksheet.
 */
export function displayChoice(ex: Extract<Exercise, { t: "choice" }>): { options: string[]; a: number } {
  const order = shuffle(ex.options.map((_, index) => index), seeded(hashString(ex.q + (ex.bs ?? "") + ex.options.join("|"))));
  return { options: order.map((index) => ex.options[index]), a: order.indexOf(ex.a) };
}

export function ChoiceView({ ex: source, locked, onAnswer }: ViewProps<"choice">) {
  const course = useCourse();
  const ex = useMemo(() => ({ ...source, ...displayChoice(source) }), [source]);
  const [picked, setPicked] = useState<number | null>(null);
  const bsOptions = ex.optLang !== "en";
  const long = ex.options.some((option) => option.length > 22);

  const choose = (index: number) => {
    if (locked || picked !== null) return;
    setPicked(index);
    onAnswer({
      ok: index === ex.a,
      model: ex.options[ex.a],
      modelLang: bsOptions ? course.id : "en",
      given: ex.options[index],
    });
  };

  useEffect(() => {
    if (locked) return;
    const onKey = (event: KeyboardEvent) => {
      const n = Number(event.key);
      if (n >= 1 && n <= ex.options.length) choose(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div>
      <p className="text-lg font-medium"><Prose lang={course.id}>{ex.q}</Prose></p>
      {ex.audio && <ClipButton clip={ex.audio} label="Play the recording" autoPlay variant="bar" className="mt-4" />}
      {ex.bs && <BsWithGap text={ex.bs} className="mt-4 text-2xl sm:text-3xl" />}
      <div className={`mt-6 grid gap-2.5 ${long ? "" : "sm:grid-cols-2"}`} role="group" aria-label="Answers">
        {ex.options.map((option, index) => {
          const isRight = locked && index === ex.a;
          const isWrong = locked && picked === index && index !== ex.a;
          return (
            <button
              key={option}
              type="button"
              disabled={locked}
              onClick={() => choose(index)}
              className={`flex min-h-14 items-center gap-3 rounded-xl border-[1.5px] border-b-4 px-4 py-3 text-left transition-colors ${
                isRight
                  ? "border-river bg-river-tint"
                  : isWrong
                    ? "border-madder bg-madder-tint"
                    : "border-line bg-surface hover:border-river disabled:opacity-60"
              }`}
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-line text-xs font-semibold text-muted" aria-hidden>
                {isRight ? <Check className="size-4 text-river-deep" /> : isWrong ? <X className="size-4 text-madder" /> : index + 1}
              </span>
              {bsOptions ? <span lang={course.id} className="bs text-lg">{option}</span> : <span>{option}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function FillView({ ex, locked, onAnswer }: ViewProps<"fill">) {
  const course = useCourse();
  const [value, setValue] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  const [before, after] = ex.s.split("___");
  const model = canonical(ex.a[0]);
  const width = Math.max(model.length, value.length, 5) + 2;

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const submit = () => {
    if (locked || !value.trim()) return;
    const verdict = checkAnswer(value, ex.a, course.id);
    onAnswer({ ...verdict, model: `${before}${verdict.model}${after}`, modelLang: course.id, given: value });
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <p className="text-lg font-medium">
        Type the missing word{ex.hint ? <>: the right form of <span lang={course.id} className="bs font-semibold text-river-deep">{ex.hint}</span></> : null}.
      </p>
      <p lang={course.id} className="bs mt-5 text-2xl leading-loose sm:text-3xl">
        {before}
        <input
          ref={ref}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          disabled={locked}
          aria-label="Missing word"
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          style={{ width: `${width}ch` }}
          className="mx-1 rounded-lg border-b-[3px] border-river bg-river-tint px-2 py-0.5 text-center font-medium focus:outline-none focus:ring-2 focus:ring-lily disabled:opacity-80"
        />
        {after}
      </p>
      {ex.en && <p className="mt-2 text-muted">{ex.en}</p>}
      {!locked && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <SpecialKeys target={ref} onInsert={setValue} />
          <button type="submit" className="btn btn-primary" disabled={!value.trim()}>Check</button>
        </div>
      )}
    </form>
  );
}

export function BuildView({ ex, locked, onAnswer }: ViewProps<"build">) {
  const course = useCourse();
  const tiles = useMemo(() => {
    const answer = tokens(canonical(ex.a));
    if (answer.length && !isProperNoun(answer[0])) answer[0] = answer[0].toLowerCase();
    return shuffle([...answer, ...(ex.extra ?? [])], seeded(hashString(ex.a)));
  }, [ex]);
  const [placed, setPlaced] = useState<number[]>([]);

  const submit = () => {
    if (locked || !placed.length) return;
    const given = placed.map((i) => tiles[i]).join(" ");
    const verdict = checkAnswer(given, [ex.a], course.id);
    onAnswer({ ok: verdict.ok, model: canonical(ex.a), modelLang: course.id, given });
  };

  return (
    <div>
      <p className="text-lg font-medium">Build the sentence in {course.language}.</p>
      <p className="mt-3 text-2xl font-semibold tracking-tight">{ex.en}</p>

      <div
        className="mt-6 flex min-h-[4.25rem] flex-wrap content-start gap-2 border-b-2 border-dashed border-line pb-3"
        aria-label="Your sentence"
        aria-live="polite"
      >
        {placed.length === 0 && <span className="self-center text-muted">Tap the words below in order.</span>}
        {placed.map((tileIndex, position) => (
          <button
            key={tileIndex}
            type="button"
            lang={course.id}
            disabled={locked}
            className="tile anim-pop"
            onClick={() => setPlaced((current) => current.filter((_, i) => i !== position))}
            aria-label={`Remove ${tiles[tileIndex]}`}
          >
            {tiles[tileIndex]}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Word bank">
        {tiles.map((tile, index) => {
          const used = placed.includes(index);
          return (
            <button
              key={index}
              type="button"
              lang={course.id}
              disabled={locked || used}
              aria-hidden={used}
              className={`tile ${used ? "tile-ghost" : ""}`}
              onClick={() => setPlaced((current) => [...current, index])}
            >
              {tile}
            </button>
          );
        })}
      </div>

      {!locked && (
        <div className="mt-6 flex items-center justify-between gap-3">
          <button type="button" className="btn btn-quiet btn-sm" onClick={() => setPlaced([])} disabled={!placed.length}>
            Clear
          </button>
          <button type="button" className="btn btn-primary" onClick={submit} disabled={!placed.length}>Check</button>
        </div>
      )}
    </div>
  );
}

export function TranslateView({ ex, locked, onAnswer }: ViewProps<"translate">) {
  const course = useCourse();
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);
  const toBs = ex.to !== "en";

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const submit = () => {
    if (locked || !value.trim()) return;
    const verdict = checkAnswer(value, ex.a, ex.to);
    onAnswer({ ...verdict, modelLang: ex.to, given: value });
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <p className="text-lg font-medium">{ex.label ?? `Write this in ${toBs ? course.language : "English"}.`}</p>
      {(ex.qLang ?? (toBs ? "en" : course.id)) === "en" ? (
        <p className="mt-3 text-2xl font-semibold tracking-tight">{ex.q}</p>
      ) : (
        <Bs as="p" lang={course.id} className="mt-3 text-2xl sm:text-3xl">{ex.q}</Bs>
      )}
      <textarea
        ref={ref}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            submit();
          }
        }}
        disabled={locked}
        rows={2}
        lang={ex.to}
        aria-label={`Your ${toBs ? course.language : "English"} translation`}
        placeholder={toBs ? course.say.placeholder : "Type the English…"}
        autoCapitalize="sentences"
        autoCorrect="off"
        spellCheck={false}
        className={`field mt-5 resize-none ${toBs ? "bs !text-xl" : ""}`}
      />
      {!locked && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {toBs ? <SpecialKeys target={ref} onInsert={setValue} /> : <span />}
          <button type="submit" className="btn btn-primary" disabled={!value.trim()}>Check</button>
        </div>
      )}
    </form>
  );
}

export function MatchView({ ex, locked, onAnswer }: ViewProps<"match">) {
  const course = useCourse();
  const seed = hashString(ex.pairs.map((pair) => pair[0]).join("|"));
  const left = useMemo(() => shuffle(ex.pairs.map((_, i) => i), seeded(seed)), [ex, seed]);
  const right = useMemo(() => shuffle(ex.pairs.map((_, i) => i), seeded(seed + 7)), [ex, seed]);
  const [pickL, setPickL] = useState<number | null>(null);
  const [pickR, setPickR] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrong, setWrong] = useState<[number, number] | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const tryPair = (l: number | null, r: number | null) => {
    if (l === null || r === null) return;
    if (l === r) {
      const next = [...matched, l];
      setMatched(next);
      setPickL(null);
      setPickR(null);
      if (next.length === ex.pairs.length) {
        onAnswer({ ok: mistakes === 0, model: "", modelLang: course.id });
      }
    } else {
      setMistakes((count) => count + 1);
      setWrong([l, r]);
      window.setTimeout(() => {
        setWrong(null);
        setPickL(null);
        setPickR(null);
      }, 450);
    }
  };

  const cell = (side: "l" | "r", pairIndex: number) => {
    const done = matched.includes(pairIndex);
    const picked = side === "l" ? pickL === pairIndex : pickR === pairIndex;
    const isWrong = wrong !== null && (side === "l" ? wrong[0] === pairIndex : wrong[1] === pairIndex);
    return (
      <button
        key={`${side}${pairIndex}`}
        type="button"
        disabled={locked || done || wrong !== null}
        lang={side === "l" ? course.id : undefined}
        onClick={() => {
          if (side === "l") {
            setPickL(pairIndex);
            tryPair(pairIndex, pickR);
          } else {
            setPickR(pairIndex);
            tryPair(pickL, pairIndex);
          }
        }}
        className={`min-h-13 w-full rounded-xl border-[1.5px] border-b-4 px-3 py-2.5 text-left transition-colors ${side === "l" ? "bs text-lg" : ""} ${
          done
            ? "border-transparent bg-river-tint text-river-deep opacity-70"
            : isWrong
              ? "anim-shake border-madder bg-madder-tint"
              : picked
                ? "border-river bg-river-tint"
                : "border-line bg-surface hover:border-river"
        }`}
      >
        {ex.pairs[pairIndex][side === "l" ? 0 : 1]}
      </button>
    );
  };

  return (
    <div>
      <p className="text-lg font-medium"><Prose lang={course.id}>{ex.q ?? `Match each ${course.language} word to its meaning.`}</Prose></p>
      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-x-6">
        <div className="space-y-2.5">{left.map((index) => cell("l", index))}</div>
        <div className="space-y-2.5">{right.map((index) => cell("r", index))}</div>
      </div>
    </div>
  );
}

export function ExerciseView({ ex, locked, onAnswer }: { ex: Exercise; locked: boolean; onAnswer: (answer: Answer) => void }) {
  switch (ex.t) {
    case "choice":
      return <ChoiceView ex={ex} locked={locked} onAnswer={onAnswer} />;
    case "fill":
      return <FillView ex={ex} locked={locked} onAnswer={onAnswer} />;
    case "build":
      return <BuildView ex={ex} locked={locked} onAnswer={onAnswer} />;
    case "translate":
      return <TranslateView ex={ex} locked={locked} onAnswer={onAnswer} />;
    case "match":
      return <MatchView ex={ex} locked={locked} onAnswer={onAnswer} />;
    case "listen":
      return <ListenView ex={ex} locked={locked} onAnswer={onAnswer} />;
  }
}

/**
 * A one-line description of an exercise, for review lists and worksheets.
 * `target` is the language of the course the exercise belongs to.
 */
export function promptOf(ex: Exercise, target: TargetLang = "bs"): { text: string; lang: Lang } {
  switch (ex.t) {
    case "choice":
      return ex.bs ? { text: ex.bs, lang: target } : { text: ex.q.replace(/[{}*]/g, ""), lang: "en" };
    case "fill":
      return { text: ex.s, lang: target };
    case "build":
      return { text: ex.en, lang: "en" };
    case "translate":
      return { text: ex.q, lang: ex.qLang ?? (ex.to === "en" ? target : "en") };
    case "match":
      return { text: "Matching pairs", lang: "en" };
    case "listen":
      return { text: ex.q ?? "Type what you hear.", lang: "en" };
  }
}

export function modelOf(ex: Exercise, target: TargetLang = "bs"): { text: string; lang: Lang } {
  switch (ex.t) {
    case "choice":
      return { text: ex.options[ex.a], lang: ex.optLang === "en" ? "en" : target };
    case "fill":
      return { text: ex.s.replace("___", canonical(ex.a[0])), lang: target };
    case "build":
      return { text: canonical(ex.a), lang: target };
    case "translate":
      return { text: canonical(ex.a[0]), lang: ex.to };
    case "match":
      return { text: ex.pairs.map((pair) => `${pair[0]} = ${pair[1]}`).join(", "), lang: target };
    case "listen":
      return { text: ex.a, lang: target };
  }
}

/** The answer handed over when the learner asks to be shown it. */
export function revealOf(ex: Exercise, target: TargetLang = "bs"): Answer {
  const model = modelOf(ex, target);
  return { ok: false, model: model.text, modelLang: model.lang, parts: ex.t === "listen" ? wordParts(ex) : undefined };
}
