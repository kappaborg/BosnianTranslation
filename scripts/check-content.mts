/**
 * Content linter. Finds every lesson, deck, dialogue and phrase group under
 * src/content by shape and checks that the exercises can actually be answered.
 *
 *   npm run check:content                 # everything
 *   npm run check:content -- past-tense   # only files whose path contains "past-tense"
 */
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { expandPattern, normalize, tokens } from "../src/lib/text";
import { NOUN_BY_NOM } from "../src/lib/nouns";
import { LESSONS, UNITS } from "../src/content/turkish/course";
import { STEMS, SUFFIXES } from "../src/content/turkish/morphology";
import { PARAGRAPHS } from "../src/content/turkish/typing";
import { attach } from "../src/lib/turkish/morphology";
import { getVerb } from "../src/lib/verbs";

const root = join(import.meta.dirname, "..", "src", "content");
const filters = process.argv.slice(2);
const problems: string[] = [];
const counts = { topics: 0, exercises: 0, decks: 0, words: 0, dialogues: 0, phrases: 0 };

/** The Turkish course has its own shapes and rules; checkTurkish() below covers it. */
const turkishRoot = join(root, "turkish");

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (full === turkishRoot) return [];
    if (statSync(full).isDirectory()) return walk(full);
    return /\.ts$/.test(name) && name !== "index.ts" && name !== "course.ts" ? [full] : [];
  });
}

type Any = Record<string, unknown>;
const isObj = (x: unknown): x is Any => typeof x === "object" && x !== null && !Array.isArray(x);

function checkBraces(where: string, text: unknown) {
  if (typeof text !== "string") return;
  let depth = 0;
  for (const ch of text) {
    if (ch === "{") depth++;
    if (ch === "}") depth--;
    if (depth < 0 || depth > 1) break;
  }
  if (depth !== 0) problems.push(`${where}: unbalanced { } in "${text.slice(0, 60)}"`);
  if ((text.match(/\*\*/g)?.length ?? 0) % 2) problems.push(`${where}: unbalanced ** in "${text.slice(0, 60)}"`);
}

function checkStars(where: string, text: unknown) {
  if (typeof text !== "string") return;
  if ((text.match(/\*/g)?.length ?? 0) % 2) problems.push(`${where}: unbalanced * in "${text}"`);
}

function checkPattern(where: string, pattern: unknown) {
  if (typeof pattern !== "string" || !pattern.trim()) {
    problems.push(`${where}: empty answer`);
    return;
  }
  const opens = (pattern.match(/[(\[]/g) ?? []).length;
  const closes = (pattern.match(/[)\]]/g) ?? []).length;
  if (opens !== closes) problems.push(`${where}: unbalanced brackets in pattern "${pattern}"`);
  if (expandPattern(pattern).some((s) => !s)) problems.push(`${where}: pattern "${pattern}" expands to an empty answer`);
}

function checkExercise(where: string, ex: Any) {
  counts.exercises++;
  checkBraces(where, ex.q);
  checkBraces(where, ex.why);
  switch (ex.t) {
    case "choice": {
      const options = ex.options as string[];
      if (!Array.isArray(options) || options.length < 2 || options.length > 5) problems.push(`${where}: choice needs 2-5 options`);
      else {
        if (new Set(options.map((o) => normalize(o))).size !== options.length) problems.push(`${where}: duplicate options`);
        if (typeof ex.a !== "number" || ex.a < 0 || ex.a >= options.length) problems.push(`${where}: answer index out of range`);
      }
      if (typeof ex.q !== "string" || !ex.q) problems.push(`${where}: choice needs a question`);
      break;
    }
    case "fill": {
      const s = ex.s as string;
      if (typeof s !== "string" || s.split("___").length !== 2) problems.push(`${where}: fill sentence needs exactly one ___`);
      if (!Array.isArray(ex.a) || !ex.a.length) problems.push(`${where}: fill needs answers`);
      else (ex.a as unknown[]).forEach((a) => checkPattern(where, a));
      break;
    }
    case "build": {
      checkPattern(where, ex.a);
      if (typeof ex.a === "string") {
        const tiles = tokens(expandPattern(ex.a)[0] ?? "");
        if (tiles.length < 2 || tiles.length > 9) problems.push(`${where}: build sentence should have 2-9 words, has ${tiles.length}`);
        const extra = (ex.extra as string[] | undefined) ?? [];
        const lower = tiles.map((t) => t.toLowerCase());
        for (const e of extra) if (lower.includes(e.toLowerCase())) problems.push(`${where}: distractor "${e}" is also in the answer`);
      }
      if (typeof ex.en !== "string" || !ex.en) problems.push(`${where}: build needs an English prompt`);
      break;
    }
    case "translate": {
      if (ex.to !== "bs" && ex.to !== "tr" && ex.to !== "en") problems.push(`${where}: translate needs to: "bs" | "tr" | "en"`);
      if (typeof ex.q !== "string" || !ex.q) problems.push(`${where}: translate needs a prompt`);
      if (!Array.isArray(ex.a) || !ex.a.length) problems.push(`${where}: translate needs answers`);
      else (ex.a as unknown[]).forEach((a) => checkPattern(where, a));
      break;
    }
    case "match": {
      const pairs = ex.pairs as [string, string][];
      if (!Array.isArray(pairs) || pairs.length < 3 || pairs.length > 6) problems.push(`${where}: match needs 3-6 pairs`);
      else {
        if (new Set(pairs.map((p) => p[0])).size !== pairs.length) problems.push(`${where}: duplicate left side in match`);
        if (new Set(pairs.map((p) => p[1])).size !== pairs.length) problems.push(`${where}: duplicate right side in match`);
      }
      break;
    }
    case "listen": {
      if (typeof ex.a !== "string" || !ex.a) problems.push(`${where}: listen needs an answer`);
      if (typeof ex.audio !== "string" || !ex.audio) problems.push(`${where}: listen needs an audio clip`);
      const parts = ex.parts as string[][] | undefined;
      if (parts && parts.map((part) => part[0]).join("") !== ex.a) problems.push(`${where}: parts do not spell "${String(ex.a)}"`);
      break;
    }
    default:
      problems.push(`${where}: unknown exercise type "${String(ex.t)}"`);
  }
}

const seenIds = new Map<string, string>();
function claim(kind: string, id: unknown, where: string) {
  if (typeof id !== "string" || !/^[a-z0-9-]+$/.test(id)) {
    problems.push(`${where}: id must be kebab-case, got "${String(id)}"`);
    return;
  }
  const key = `${kind}:${id}`;
  if (seenIds.has(key)) problems.push(`${where}: duplicate ${kind} id "${id}" (also in ${seenIds.get(key)})`);
  seenIds.set(key, where);
}

function checkTopic(file: string, topic: Any) {
  counts.topics++;
  const where = `${file} [${String(topic.id)}]`;
  claim("topic", topic.id, where);
  for (const key of ["title", "bsTitle", "level", "summary", "group"]) if (!topic[key]) problems.push(`${where}: missing ${key}`);
  (topic.blocks as Any[]).forEach((block, i) => {
    const at = `${where} block ${i + 1}`;
    if (block.k === "p" || block.k === "tip" || block.k === "h") checkBraces(at, block.text);
    if (block.k === "examples") for (const item of block.items as Any[]) { checkStars(at, item.bs); if (!item.en) problems.push(`${at}: example without English`); }
    if (block.k === "table") {
      const head = block.head as string[];
      (block.rows as string[][]).forEach((row, r) => {
        if (row.length !== head.length) problems.push(`${at}: row ${r + 1} has ${row.length} cells, header has ${head.length}`);
        row.forEach((cell) => checkStars(at, cell));
      });
    }
    if (block.k === "conj" && !getVerb(block.verb as string)) problems.push(`${at}: verb "${String(block.verb)}" is not in lib/verbs.ts`);
    if (block.k === "decl" && !NOUN_BY_NOM.has(block.noun as string)) problems.push(`${at}: noun "${String(block.noun)}" is not in lib/nouns.ts`);
  });
  const exercises = topic.exercises as Any[];
  if (exercises.length < 10) problems.push(`${where}: only ${exercises.length} exercises (want 10+)`);
  const kinds = new Set(exercises.map((e) => e.t));
  for (const need of ["build", "translate"]) if (!kinds.has(need)) problems.push(`${where}: no "${need}" exercise`);
  exercises.forEach((ex, i) => checkExercise(`${where} ex ${i + 1}`, ex));
}

function checkDeck(file: string, deck: Any) {
  counts.decks++;
  const where = `${file} [${String(deck.id)}]`;
  claim("deck", deck.id, where);
  const words = deck.words as Any[];
  counts.words += words.length;
  if (words.length < 8) problems.push(`${where}: only ${words.length} words`);
  const seen = new Set<string>();
  for (const word of words) {
    if (!word.bs || !word.en) problems.push(`${where}: word missing bs/en`);
    if (seen.has(word.bs as string)) problems.push(`${where}: duplicate word "${String(word.bs)}"`);
    seen.add(word.bs as string);
    if (word.ex && (!Array.isArray(word.ex) || word.ex.length !== 2)) problems.push(`${where}: "${String(word.bs)}" example must be [bs, en]`);
  }
  const ens = words.map((w) => w.en);
  if (new Set(ens).size !== ens.length) problems.push(`${where}: two words share the same English gloss (quiz options would be ambiguous)`);
}

function checkDialogue(file: string, d: Any) {
  counts.dialogues++;
  const where = `${file} [${String(d.id)}]`;
  claim("dialogue", d.id, where);
  if ((d.lines as Any[]).length < 6) problems.push(`${where}: dialogue is very short`);
  (d.exercises as Any[]).forEach((ex, i) => checkExercise(`${where} ex ${i + 1}`, ex));
}

function classify(file: string, value: unknown) {
  if (Array.isArray(value)) return value.forEach((item) => classify(file, item));
  if (!isObj(value)) return;
  if (Array.isArray(value.blocks) && Array.isArray(value.exercises)) return checkTopic(file, value);
  if (Array.isArray(value.words) && isObj(value.words[0]) && typeof value.blurb === "string" && !("sections" in value) && !("lat" in value)) return checkDeck(file, value);
  if (Array.isArray(value.lines) && Array.isArray(value.exercises)) return checkDialogue(file, value);
  if (Array.isArray(value.phrases) && isObj(value.phrases[0])) {
    claim("phrases", value.id, file);
    counts.phrases += value.phrases.length;
  }
}

const files = walk(root).filter((f) => !filters.length || filters.some((x) => f.includes(x)));
for (const full of files) {
  const file = relative(join(root, ".."), full);
  try {
    const mod = (await import(pathToFileURL(full).href)) as Any;
    for (const value of Object.values(mod)) classify(file, value);
  } catch (err) {
    problems.push(`${file}: failed to load: ${(err as Error).message}`);
  }
}

/**
 * The Turkish course: every lesson has its words, dialogue and exercises, every
 * clip named exists on disk in both formats and speeds, and every word that is
 * cut into suffixes is what the suffix engine itself produces.
 */
function checkTurkish(): string {
  const file = "content/turkish";
  const tr = { lessons: 0, words: 0, clips: 0 };
  const suffixIds = new Set(SUFFIXES.map((suffix) => suffix.id));
  const unitIds = new Set(UNITS.map((unit) => unit.id));
  const audioDir = join(root, "..", "..", "public", "audio", "tr");

  const clip = (where: string, name: string) => {
    tr.clips++;
    if (!name) return problems.push(`${where}: missing audio clip name`);
    for (const ending of [".webm", ".m4a", ".slow.webm", ".slow.m4a"]) {
      if (!existsSync(join(audioDir, name + ending))) problems.push(`${where}: public/audio/tr/${name}${ending} does not exist`);
    }
  };

  for (const lesson of LESSONS) {
    tr.lessons++;
    const where = `${file}/lessons.ts [${lesson.id}]`;
    claim("turkish lesson", lesson.id, where);
    if (!unitIds.has(lesson.unit)) problems.push(`${where}: unit "${lesson.unit}" is not in course.ts`);
    if (!lesson.title || !lesson.trTitle) problems.push(`${where}: missing title`);

    const words = lesson.words;
    tr.words += words.length;
    if (words.length < 4) problems.push(`${where}: only ${words.length} words (the practice needs four to choose between)`);
    for (const key of ["id", "tr", "en"] as const) {
      const values = words.map((word) => word[key]);
      if (values.some((value) => !value)) problems.push(`${where}: a word is missing ${key}`);
      if (new Set(values).size !== values.length) problems.push(`${where}: two words share the same ${key}`);
    }
    words.forEach((word) => clip(`${where} word "${word.tr}"`, word.audio));

    const lines = lesson.dialogue;
    if (lines.length < 2) problems.push(`${where}: dialogue is very short`);
    lines.forEach((line, i) => {
      if (!line.who || !line.tr || !line.en) problems.push(`${where} line ${i + 1}: needs who, tr and en`);
      clip(`${where} line ${i + 1}`, line.audio);
    });

    lesson.exercises.forEach((ex, i) => {
      const at = `${where} ex ${i + 1}`;
      checkExercise(at, ex);
      if ("audio" in ex && ex.audio !== undefined) clip(at, ex.audio);
      if (ex.t === "match") {
        for (const [left] of ex.pairs) if (!words.some((word) => word.tr === left)) problems.push(`${at}: "${left}" is not one of the lesson's words`);
      }
      if (ex.t === "listen" && ex.parts) {
        const [[stem], ...rest] = ex.parts;
        const ids = rest.map((part) => part[1] ?? "");
        const unknown = ids.find((id) => !suffixIds.has(id));
        if (unknown !== undefined) return problems.push(`${at}: suffix "${unknown}" is not in morphology.ts`);
        // The stem is written as it appears in the word (gid, not git), so the engine should rebuild the same pieces.
        try {
          const built = attach(stem, ids, SUFFIXES);
          const made = [built.stem, ...built.suffixes.map((suffix) => suffix.surface)].join("-");
          const written = ex.parts.map((part) => part[0]).join("-");
          if (made !== written) problems.push(`${at}: written as ${written}, but the suffix engine builds ${made}`);
        } catch (err) {
          problems.push(`${at}: ${(err as Error).message}`);
        }
      }
    });
  }

  for (const unit of UNITS) {
    if (!LESSONS.some((lesson) => lesson.unit === unit.id)) problems.push(`${file}/course.ts [${unit.id}]: unit has no lessons`);
    if (!PARAGRAPHS.some((paragraph) => paragraph.unit === unit.id)) problems.push(`${file}/typing.ts: no paragraph for unit ${unit.id}`);
  }
  if (new Set(STEMS.map((stem) => stem.surface)).size !== STEMS.length) problems.push(`${file}/morphology.ts: a stem is listed twice`);
  for (const paragraph of PARAGRAPHS) {
    const sentences = (text: string) => (text.match(/[^.!?]+[.!?]+\s*|[^.!?]+$/g) ?? []).length;
    if (sentences(paragraph.text) !== sentences(paragraph.en)) problems.push(`${file}/typing.ts [${paragraph.id}]: Turkish and English have different numbers of sentences`);
  }
  return `Turkish: ${tr.lessons} lessons, ${tr.words} words, ${tr.clips} audio clips checked`;
}

const turkishSummary = !filters.length || filters.some((x) => "turkish".includes(x) || x.includes("turkish")) ? checkTurkish() : null;

console.log(
  `${files.length} files: ${counts.topics} grammar topics, ${counts.exercises} exercises, ${counts.decks} decks (${counts.words} words), ${counts.dialogues} dialogues, ${counts.phrases} phrases`,
);
if (turkishSummary) console.log(turkishSummary);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n` + problems.map((p) => `  - ${p}`).join("\n"));
  process.exit(1);
}
console.log("Content OK");
