/**
 * Generated practice. The verb and noun engines can produce an endless supply
 * of conjugation, case, rewrite and translation questions, so drills never
 * run out and worksheets can be regenerated from a seed.
 */
import { CASE_FRAMES, CASES, type CaseId, NOUNS, type Noun } from "./nouns";
import { sample, shuffle } from "./text";
import type { Exercise, Tense } from "./types";
import { DRILL_SUBJECTS, getVerb, phraseAfterPronoun, present, standalone, TENSE_LABEL, type Verb, VERBS } from "./verbs";

type Random = () => number;
const pick = <T,>(items: readonly T[], random: Random): T => items[Math.floor(random() * items.length)];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const EN_PERSON = ["I", "you", "he / she", "we", "you (plural)", "they"];

/** "Ona ___ ." with the verb phrase as the gap. */
function conjugationFill(verb: Verb, tense: Tense, random: Random): Exercise {
  const subject = pick(DRILL_SUBJECTS, random);
  const answers = new Set<string>();
  // ja, ti, mi, vi do not reveal gender, so both participles are right in the past.
  const genders: ("m" | "f")[] = tense === "past" && ["ja", "ti", "mi", "vi"].includes(subject.bs) ? ["m", "f"] : [subject.gender];
  for (const g of genders) answers.add(phraseAfterPronoun(verb, tense, subject.person, g));
  return {
    t: "fill",
    s: `${cap(subject.bs)} ___.`,
    hint: verb.inf,
    a: [...answers],
    en: `${verb.en}: ${TENSE_LABEL[tense].en.toLowerCase()} tense`,
    why:
      tense === "present"
        ? `{${verb.inf}} → {${verb.p1}} in the I-form; the other persons build on that stem.`
        : tense === "past"
          ? `Past = short form of {biti} + participle ({${verb.pm}}, {${verb.pf}}) agreeing with the subject.`
          : `Future = {ću, ćeš, će, ćemo, ćete, će} + the infinitive.`,
  };
}

function conjugationChoice(verb: Verb, random: Random): Exercise | null {
  if (verb.refl) return null;
  const forms = present(verb);
  const person = Math.floor(random() * 6);
  const others = shuffle([...new Set(forms.filter((form) => form !== forms[person]))], random).slice(0, 3);
  if (others.length < 2) return null;
  const options = shuffle([forms[person], ...others], random);
  return {
    t: "choice",
    q: `Present tense of {${verb.inf}} (${verb.en}). Which form goes with **${EN_PERSON[person]}**?`,
    options,
    a: options.indexOf(forms[person]),
  };
}

export function conjugationDrill(opts: { tenses: Tense[]; count: number; verbs?: Verb[]; random?: Random }): Exercise[] {
  const random = opts.random ?? Math.random;
  const pool = opts.verbs ?? VERBS;
  const out: Exercise[] = [];
  let guard = 0;
  while (out.length < opts.count && guard++ < opts.count * 6) {
    const verb = pick(pool, random);
    const tense = pick(opts.tenses, random);
    if (tense === "present" && random() < 0.25) {
      const choice = conjugationChoice(verb, random);
      if (choice) out.push(choice);
      continue;
    }
    out.push(conjugationFill(verb, tense, random));
  }
  return out;
}

/** Nouns that make sensible sentences in every frame. */
const DRILL_NOUNS = NOUNS.filter((noun) => !["ljubav", "noć", "kafa", "dan", "ime", "mjesto"].includes(noun.nom));

export function caseDrill(opts: { cases: CaseId[]; count: number; random?: Random; nouns?: Noun[] }): Exercise[] {
  const random = opts.random ?? Math.random;
  const out: Exercise[] = [];
  const seen = new Set<string>();
  let guard = 0;
  while (out.length < opts.count && guard++ < opts.count * 8) {
    const caseId = pick(opts.cases, random);
    const frame = CASE_FRAMES[caseId];
    const pool = (opts.nouns ?? DRILL_NOUNS).filter((noun) => !frame.animateOnly || noun.animate);
    const noun = pick(pool, random);
    const plural = random() < 0.35;
    const key = `${caseId}:${noun.nom}:${plural}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const index = CASES.findIndex((c) => c.id === caseId);
    const form = (plural ? noun.pl : noun.sg)[index];
    const info = CASES[index];
    const english = noun.en.split(",")[0];
    const englishNoun = plural ? (noun.enPl ?? `${english}s`) : english;
    out.push({
      t: "fill",
      s: (plural ? frame.pl : frame.sg),
      hint: plural ? `${noun.nom}, plural` : noun.nom,
      a: [form],
      en: (plural ? frame.enPl : frame.enSg).replace("___", englishNoun),
      why: `${info.name} ${plural ? "plural" : "singular"} of {${noun.nom}} is {${form}}.`,
    });
  }
  return out;
}

/** Verb + complement pairs with enough English to generate full sentences in three tenses. */
export const SENTENCE_BANK: { verb: string; comp: string; en: [base: string, s: string, past: string, ing: string]; enComp: string }[] = [
  { verb: "raditi", comp: "u banci", en: ["work", "works", "worked", "working"], enComp: "in a bank" },
  { verb: "čitati", comp: "knjigu", en: ["read", "reads", "read", "reading"], enComp: "a book" },
  { verb: "piti", comp: "kafu", en: ["drink", "drinks", "drank", "drinking"], enComp: "coffee" },
  { verb: "učiti", comp: "bosanski", en: ["learn", "learns", "learned", "learning"], enComp: "Bosnian" },
  { verb: "gledati", comp: "film", en: ["watch", "watches", "watched", "watching"], enComp: "a film" },
  { verb: "ići", comp: "u školu", en: ["go", "goes", "went", "going"], enComp: "to school" },
  { verb: "pisati", comp: "pismo", en: ["write", "writes", "wrote", "writing"], enComp: "a letter" },
  { verb: "jesti", comp: "hljeb", en: ["eat", "eats", "ate", "eating"], enComp: "bread" },
  { verb: "putovati", comp: "u Mostar", en: ["travel", "travels", "travelled", "travelling"], enComp: "to Mostar" },
  { verb: "živjeti", comp: "u Sarajevu", en: ["live", "lives", "lived", "living"], enComp: "in Sarajevo" },
  { verb: "kuhati", comp: "ručak", en: ["cook", "cooks", "cooked", "cooking"], enComp: "lunch" },
  { verb: "slušati", comp: "muziku", en: ["listen", "listens", "listened", "listening"], enComp: "to music" },
  { verb: "čekati", comp: "autobus", en: ["wait", "waits", "waited", "waiting"], enComp: "for the bus" },
  { verb: "kupovati", comp: "voće", en: ["buy", "buys", "bought", "buying"], enComp: "fruit" },
  { verb: "pjevati", comp: "pjesmu", en: ["sing", "sings", "sang", "singing"], enComp: "a song" },
  { verb: "spavati", comp: "u hotelu", en: ["sleep", "sleeps", "slept", "sleeping"], enComp: "in a hotel" },
  { verb: "tražiti", comp: "ključ", en: ["look", "looks", "looked", "looking"], enComp: "for the key" },
  { verb: "voziti", comp: "auto", en: ["drive", "drives", "drove", "driving"], enComp: "a car" },
];

interface Subject { bs: string; person: number; gender: "m" | "f"; en: string; ambiguous: boolean }
const SUBJECTS: Subject[] = [
  { bs: "ja", person: 0, gender: "m", en: "I", ambiguous: true },
  { bs: "ti", person: 1, gender: "m", en: "you", ambiguous: true },
  { bs: "on", person: 2, gender: "m", en: "he", ambiguous: false },
  { bs: "ona", person: 2, gender: "f", en: "she", ambiguous: false },
  { bs: "mi", person: 3, gender: "m", en: "we", ambiguous: true },
  { bs: "oni", person: 5, gender: "m", en: "they", ambiguous: true },
];

/** Every accepted Bosnian rendering of subject + verb + complement in a tense. */
function bosnianVariants(verb: Verb, comp: string, tense: Tense, subject: Subject, loose: boolean): string[] {
  const out: string[] = [];
  const genders: ("m" | "f")[] = tense === "past" && subject.ambiguous ? ["m", "f"] : [subject.gender];
  const subjects = loose && subject.bs === "oni" ? ["oni", "one"] : [subject.bs];
  for (const g of genders) {
    for (const s of subjects) {
      const gender = s === "one" ? "f" : g;
      out.push(`${cap(s)} ${phraseAfterPronoun(verb, tense, subject.person, gender)} ${comp}`);
    }
    out.push(`${cap(standalone(verb, tense, subject.person, g))} ${comp}`);
  }
  if (loose && subject.bs === "ti") {
    // English "you" may also be the plural or polite vi.
    for (const g of genders) {
      out.push(`Vi ${phraseAfterPronoun(verb, tense, 4, g)} ${comp}`);
      out.push(`${cap(standalone(verb, tense, 4, g))} ${comp}`);
    }
  }
  return [...new Set(out)];
}

function englishSentence(entry: (typeof SENTENCE_BANK)[number], tense: Tense, subject: Subject): string {
  const [, , past, ing] = entry.en;
  const be = subject.en === "I" ? "am" : ["he", "she"].includes(subject.en) ? "is" : "are";
  const verb = tense === "present" ? `${be} ${ing}` : tense === "past" ? past : `will ${entry.en[0]}`;
  return `${cap(subject.en)} ${verb} ${entry.enComp}.`;
}

function englishVariants(entry: (typeof SENTENCE_BANK)[number], tense: Tense, subject: Subject): string[] {
  const [base, s, past, ing] = entry.en;
  const third = ["he", "she"].includes(subject.en);
  const be = subject.en === "I" ? "am" : third ? "is" : "are";
  const subj = cap(subject.en);
  const c = entry.enComp;
  if (tense === "present") return [`${subj} ${be} ${ing} ${c}`, `${subj} ${third ? s : base} ${c}`];
  if (tense === "past") {
    const was = subject.en === "I" || third ? "was" : "were";
    return [`${subj} ${past} ${c}`, `${subj} ${was} ${ing} ${c}`, `${subj} used to ${base} ${c}`];
  }
  return [`${subj} will ${base} ${c}`, `${subj} ${be} going to ${base} ${c}`, `${subj} will be ${ing} ${c}`];
}

/** Translate generated sentences in a given tense, both directions. */
export function tenseTranslationDrill(opts: { tenses: Tense[]; count: number; random?: Random; direction?: "bs" | "en" | "both" }): Exercise[] {
  const random = opts.random ?? Math.random;
  const direction = opts.direction ?? "both";
  const combos = shuffle(
    SENTENCE_BANK.flatMap((entry) => SUBJECTS.flatMap((subject) => opts.tenses.map((tense) => ({ entry, subject, tense })))),
    random,
  ).slice(0, opts.count);
  return combos.map(({ entry, subject, tense }) => {
    const verb = getVerb(entry.verb)!;
    const toBs = direction === "both" ? random() < 0.6 : direction === "bs";
    if (toBs) {
      return { t: "translate", to: "bs", q: englishSentence(entry, tense, subject), a: bosnianVariants(verb, entry.comp, tense, subject, true) };
    }
    const bs = `${cap(subject.bs)} ${phraseAfterPronoun(verb, tense, subject.person, subject.gender)} ${entry.comp}.`;
    const answers = englishVariants(entry, tense, subject);
    // "ti" and "oni" have one English form each, but he/she must match.
    return { t: "translate", to: "en", q: bs, a: answers };
  });
}

/** Rewrite a Bosnian sentence in another tense. */
export function tenseRewriteDrill(opts: { from: Tense[]; to: Tense[]; count: number; random?: Random }): Exercise[] {
  const random = opts.random ?? Math.random;
  const out: Exercise[] = [];
  const seen = new Set<string>();
  let guard = 0;
  while (out.length < opts.count && guard++ < opts.count * 8) {
    const entry = pick(SENTENCE_BANK, random);
    const subject = pick(SUBJECTS, random);
    const from = pick(opts.from, random);
    const to = pick(opts.to.filter((tense) => tense !== from), random);
    if (!to) continue;
    const key = `${entry.verb}:${subject.bs}:${from}:${to}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const verb = getVerb(entry.verb)!;
    out.push({
      t: "translate",
      to: "bs",
      qLang: "bs",
      label: `Rewrite this sentence in the ${TENSE_LABEL[to].en.toLowerCase()} tense.`,
      q: `${cap(subject.bs)} ${phraseAfterPronoun(verb, from, subject.person, subject.gender)} ${entry.comp}.`,
      a: bosnianVariants(verb, entry.comp, to, subject, false),
      why:
        to === "past"
          ? `Past: {${["sam", "si", "je", "smo", "ste", "su"][subject.person]}} + {${verb.pm}} / {${verb.pf}} (the participle agrees with the subject).`
          : to === "future"
            ? `Future: {${["ću", "ćeš", "će", "ćemo", "ćete", "će"][subject.person]}} + infinitive {${verb.inf}}.`
            : `Present: {${present(verb)[subject.person]}}.`,
    });
  }
  return out;
}

/** A balanced tense workout: forms, rewriting and translation. */
export function tenseTrainer(opts: { tenses: Tense[]; count: number; random?: Random }): Exercise[] {
  const random = opts.random ?? Math.random;
  const third = Math.max(2, Math.round(opts.count / 3));
  const all: Tense[] = ["present", "past", "future"];
  const rewriteFrom = all.filter((tense) => !opts.tenses.includes(tense));
  const parts = [
    ...conjugationDrill({ tenses: opts.tenses, count: third, random }),
    ...tenseRewriteDrill({ from: rewriteFrom.length ? rewriteFrom : all, to: opts.tenses, count: third, random }),
    ...tenseTranslationDrill({ tenses: opts.tenses, count: opts.count - 2 * third, random }),
  ];
  return parts.slice(0, opts.count);
}

export function pickExercises(pool: Exercise[], count: number, random: Random = Math.random): Exercise[] {
  return sample(pool, count, random);
}
