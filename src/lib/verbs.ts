/**
 * Verb data and a small conjugation engine for present, past (perfekt) and
 * future (futur I). Each verb stores only its principal parts; every other
 * form is derived, so tables and drills always agree with each other.
 */
import type { Tense } from "./types";

export interface Verb {
  inf: string;
  en: string;
  /** Present, 1st person singular (radim). */
  p1: string;
  /** Present, 3rd person plural (rade). */
  p3: string;
  /** Past participle, masculine singular (radio). */
  pm: string;
  /** Past participle, feminine singular (radila). */
  pf: string;
  aspect: "impf" | "pf";
  /** The aspect partner, if it is in this list. */
  pair?: string;
  refl?: boolean;
  /** Full present tense when it cannot be derived from p1/p3. */
  present?: [string, string, string, string, string, string];
  /** Negative present when it is not simply "ne" + verb. */
  negPresent?: [string, string, string, string, string, string];
  level: "A1" | "A2" | "B1";
}

const v = (
  inf: string, en: string, p1: string, p3: string, pm: string, pf: string,
  aspect: "impf" | "pf" = "impf", level: Verb["level"] = "A1", extra: Partial<Verb> = {},
): Verb => ({ inf, en, p1, p3, pm, pf, aspect, level, ...extra });

export const VERBS: Verb[] = [
  v("biti", "to be", "sam", "su", "bio", "bila", "impf", "A1", {
    present: ["sam", "si", "je", "smo", "ste", "su"],
    negPresent: ["nisam", "nisi", "nije", "nismo", "niste", "nisu"],
  }),
  v("imati", "to have", "imam", "imaju", "imao", "imala", "impf", "A1", {
    negPresent: ["nemam", "nemaš", "nema", "nemamo", "nemate", "nemaju"],
  }),
  v("raditi", "to work, to do", "radim", "rade", "radio", "radila", "impf", "A1", { pair: "uraditi" }),
  v("govoriti", "to speak", "govorim", "govore", "govorio", "govorila"),
  v("učiti", "to learn, to study", "učim", "uče", "učio", "učila", "impf", "A1", { pair: "naučiti" }),
  v("čitati", "to read", "čitam", "čitaju", "čitao", "čitala", "impf", "A1", { pair: "pročitati" }),
  v("pisati", "to write", "pišem", "pišu", "pisao", "pisala", "impf", "A1", { pair: "napisati" }),
  v("piti", "to drink", "pijem", "piju", "pio", "pila", "impf", "A1", { pair: "popiti" }),
  v("jesti", "to eat", "jedem", "jedu", "jeo", "jela", "impf", "A1", { pair: "pojesti" }),
  v("ići", "to go", "idem", "idu", "išao", "išla"),
  v("voljeti", "to love, to like", "volim", "vole", "volio", "voljela"),
  v("živjeti", "to live", "živim", "žive", "živio", "živjela"),
  v("stanovati", "to reside, to live (somewhere)", "stanujem", "stanuju", "stanovao", "stanovala"),
  v("znati", "to know", "znam", "znaju", "znao", "znala"),
  v("vidjeti", "to see", "vidim", "vide", "vidio", "vidjela"),
  v("gledati", "to watch", "gledam", "gledaju", "gledao", "gledala"),
  v("slušati", "to listen", "slušam", "slušaju", "slušao", "slušala"),
  v("pitati", "to ask", "pitam", "pitaju", "pitao", "pitala"),
  v("razumjeti", "to understand", "razumijem", "razumiju", "razumio", "razumjela"),
  v("zvati se", "to be called", "zovem", "zovu", "zvao", "zvala", "impf", "A1", { refl: true }),
  v("željeti", "to want, to wish", "želim", "žele", "želio", "željela"),
  v("htjeti", "to want", "hoću", "hoće", "htio", "htjela", "impf", "A1", {
    present: ["hoću", "hoćeš", "hoće", "hoćemo", "hoćete", "hoće"],
    negPresent: ["neću", "nećeš", "neće", "nećemo", "nećete", "neće"],
  }),
  v("moći", "to be able to, can", "mogu", "mogu", "mogao", "mogla", "impf", "A1", {
    present: ["mogu", "možeš", "može", "možemo", "možete", "mogu"],
  }),
  v("morati", "to have to, must", "moram", "moraju", "morao", "morala"),
  v("trebati", "to need", "trebam", "trebaju", "trebao", "trebala"),
  v("spavati", "to sleep", "spavam", "spavaju", "spavao", "spavala"),
  v("kuhati", "to cook", "kuham", "kuhaju", "kuhao", "kuhala"),
  v("kupovati", "to buy, to shop", "kupujem", "kupuju", "kupovao", "kupovala", "impf", "A1", { pair: "kupiti" }),
  v("putovati", "to travel", "putujem", "putuju", "putovao", "putovala"),
  v("igrati", "to play", "igram", "igraju", "igrao", "igrala"),
  v("pjevati", "to sing", "pjevam", "pjevaju", "pjevao", "pjevala"),
  v("misliti", "to think", "mislim", "misle", "mislio", "mislila", "impf", "A2"),
  v("čekati", "to wait", "čekam", "čekaju", "čekao", "čekala", "impf", "A2"),
  v("tražiti", "to look for", "tražim", "traže", "tražio", "tražila", "impf", "A2", { pair: "naći" }),
  v("trčati", "to run", "trčim", "trče", "trčao", "trčala", "impf", "A2"),
  v("sjediti", "to sit", "sjedim", "sjede", "sjedio", "sjedila", "impf", "A2", { pair: "sjesti" }),
  v("stajati", "to stand", "stojim", "stoje", "stajao", "stajala", "impf", "A2"),
  v("nositi", "to carry, to wear", "nosim", "nose", "nosio", "nosila", "impf", "A2"),
  v("voziti", "to drive", "vozim", "voze", "vozio", "vozila", "impf", "A2"),
  v("plivati", "to swim", "plivam", "plivaju", "plivao", "plivala", "impf", "A2"),
  v("razgovarati", "to talk, to chat", "razgovaram", "razgovaraju", "razgovarao", "razgovarala", "impf", "A2"),
  v("davati", "to give", "dajem", "daju", "davao", "davala", "impf", "A2", { pair: "dati" }),
  v("prodavati", "to sell", "prodajem", "prodaju", "prodavao", "prodavala", "impf", "A2"),
  v("kazati", "to say, to tell", "kažem", "kažu", "kazao", "kazala", "impf", "A2"),
  v("vjerovati", "to believe", "vjerujem", "vjeruju", "vjerovao", "vjerovala", "impf", "A2"),
  v("prati", "to wash", "perem", "peru", "prao", "prala", "impf", "A2"),
  v("smjeti", "to be allowed to, may", "smijem", "smiju", "smio", "smjela", "impf", "A2"),
  v("odmarati se", "to rest", "odmaram", "odmaraju", "odmarao", "odmarala", "impf", "A2", { refl: true }),
  v("buditi se", "to wake up", "budim", "bude", "budio", "budila", "impf", "A2", { refl: true }),
  v("smijati se", "to laugh", "smijem", "smiju", "smijao", "smijala", "impf", "A2", { refl: true }),
  v("doći", "to come, to arrive", "dođem", "dođu", "došao", "došla", "pf", "A2"),
  v("kupiti", "to buy", "kupim", "kupe", "kupio", "kupila", "pf", "A2", { pair: "kupovati" }),
  v("dati", "to give", "dam", "daju", "dao", "dala", "pf", "A2", { pair: "davati" }),
  v("uzeti", "to take", "uzmem", "uzmu", "uzeo", "uzela", "pf", "A2"),
  v("naći", "to find", "nađem", "nađu", "našao", "našla", "pf", "A2", { pair: "tražiti" }),
  v("platiti", "to pay", "platim", "plate", "platio", "platila", "pf", "A2"),
  v("početi", "to begin", "počnem", "počnu", "počeo", "počela", "pf", "A2"),
  v("otvoriti", "to open", "otvorim", "otvore", "otvorio", "otvorila", "pf", "A2"),
  v("zatvoriti", "to close", "zatvorim", "zatvore", "zatvorio", "zatvorila", "pf", "A2"),
  v("pomoći", "to help", "pomognem", "pomognu", "pomogao", "pomogla", "pf", "A2"),
  v("vratiti se", "to return, to come back", "vratim", "vrate", "vratio", "vratila", "pf", "A2", { refl: true }),
  v("napisati", "to write (and finish)", "napišem", "napišu", "napisao", "napisala", "pf", "A2", { pair: "pisati" }),
  v("pročitati", "to read (through)", "pročitam", "pročitaju", "pročitao", "pročitala", "pf", "A2", { pair: "čitati" }),
  v("popiti", "to drink (up)", "popijem", "popiju", "popio", "popila", "pf", "A2", { pair: "piti" }),
  v("pojesti", "to eat (up)", "pojedem", "pojedu", "pojeo", "pojela", "pf", "A2", { pair: "jesti" }),
  v("naučiti", "to learn (fully)", "naučim", "nauče", "naučio", "naučila", "pf", "A2", { pair: "učiti" }),
  v("uraditi", "to do, to get done", "uradim", "urade", "uradio", "uradila", "pf", "A2", { pair: "raditi" }),
  v("sjesti", "to sit down", "sjednem", "sjednu", "sjeo", "sjela", "pf", "B1", { pair: "sjediti" }),
  v("ustati", "to get up", "ustanem", "ustanu", "ustao", "ustala", "pf", "B1"),
  v("donijeti", "to bring", "donesem", "donesu", "donio", "donijela", "pf", "B1"),
];

export const VERB_BY_INF = new Map(VERBS.map((verb) => [verb.inf, verb]));

export function getVerb(inf: string): Verb | undefined {
  return VERB_BY_INF.get(inf) ?? VERB_BY_INF.get(`${inf} se`);
}

export const PRONOUNS = ["ja", "ti", "on / ona / ono", "mi", "vi", "oni / one / ona"] as const;
export const PRONOUNS_EN = ["I", "you", "he / she / it", "we", "you (plural, formal)", "they"] as const;
/** One concrete pronoun per person, with gender, for drills. */
export const DRILL_SUBJECTS: { bs: string; person: number; gender: "m" | "f" }[] = [
  { bs: "ja", person: 0, gender: "m" },
  { bs: "ja", person: 0, gender: "f" },
  { bs: "ti", person: 1, gender: "m" },
  { bs: "ti", person: 1, gender: "f" },
  { bs: "on", person: 2, gender: "m" },
  { bs: "ona", person: 2, gender: "f" },
  { bs: "mi", person: 3, gender: "m" },
  { bs: "vi", person: 4, gender: "m" },
  { bs: "oni", person: 5, gender: "m" },
  { bs: "one", person: 5, gender: "f" },
];

const BITI = ["sam", "si", "je", "smo", "ste", "su"] as const;
const NISAM = ["nisam", "nisi", "nije", "nismo", "niste", "nisu"] as const;
const CU = ["ću", "ćeš", "će", "ćemo", "ćete", "će"] as const;
const NECU = ["neću", "nećeš", "neće", "nećemo", "nećete", "neće"] as const;

/** The bare infinitive, without the reflexive "se". */
export function bareInf(verb: Verb): string {
  return verb.inf.replace(/ se$/, "");
}

export function present(verb: Verb): string[] {
  if (verb.present) return [...verb.present];
  const stem = verb.p1.slice(0, -1);
  return [verb.p1, `${stem}š`, stem, `${stem}mo`, `${stem}te`, verb.p3];
}

export function negativePresent(verb: Verb): string[] {
  if (verb.negPresent) return [...verb.negPresent];
  return present(verb).map((form) => `ne ${form}`);
}

/** Participle forms: singular m/f/n and plural m/f/n. */
export function participle(verb: Verb): { sg: [string, string, string]; pl: [string, string, string] } {
  const stem = verb.pf.slice(0, -1);
  return { sg: [verb.pm, verb.pf, `${stem}o`], pl: [`${stem}i`, `${stem}e`, verb.pf] };
}

/** "radit" for "raditi" (used before ću); -ći verbs stay whole. */
export function futureStem(verb: Verb): string {
  const inf = bareInf(verb);
  return inf.endsWith("ti") ? inf.slice(0, -1) : inf;
}

export interface FormRow {
  person: number;
  pronoun: string;
  /** The form(s) as a sentence would start with them, no subject pronoun: "radio sam". */
  forms: string[];
  /** What follows an explicit subject pronoun: "sam radio" (ja sam radio). */
  afterPronoun: string[];
}

/** The verb phrase with no subject pronoun, as it would open a sentence. */
export function standalone(
  verb: Verb, tense: Tense, person: number, gender: "m" | "f" | "n", negative = false,
): string {
  const s = verb.refl ? " se" : "";
  if (tense === "present") {
    return `${(negative ? negativePresent(verb) : present(verb))[person]}${s}`;
  }
  if (tense === "past") {
    const part = participle(verb);
    const g = gender === "m" ? 0 : gender === "f" ? 1 : 2;
    const p = person >= 3 ? part.pl[g] : part.sg[g];
    if (negative) return `${NISAM[person]}${s} ${p}`;
    // "je" drops out next to "se": vratio se
    if (verb.refl && person === 2) return `${p} se`;
    return `${p} ${BITI[person]}${s}`;
  }
  if (negative) return `${NECU[person]}${s} ${bareInf(verb)}`;
  return `${futureStem(verb)} ${CU[person]}${s}`;
}

/** The verb phrase that follows an explicit subject pronoun: (ona) "je radila". */
export function phraseAfterPronoun(
  verb: Verb, tense: Tense, person: number, gender: "m" | "f" | "n", negative = false,
): string {
  const pre = verb.refl ? "se " : "";
  if (tense === "present") {
    return `${pre}${(negative ? negativePresent(verb) : present(verb))[person]}`;
  }
  if (tense === "past") {
    const part = participle(verb);
    const g = gender === "m" ? 0 : gender === "f" ? 1 : 2;
    const p = person >= 3 ? part.pl[g] : part.sg[g];
    if (negative) return `${pre}${NISAM[person]} ${p}`;
    if (verb.refl && person === 2) return `se ${p}`;
    return `${BITI[person]}${verb.refl ? " se" : ""} ${p}`;
  }
  if (negative) return `${pre}${NECU[person]} ${bareInf(verb)}`;
  return `${CU[person]}${verb.refl ? " se" : ""} ${bareInf(verb)}`;
}

/** The six rows of a tense table. Past rows list masculine / feminine (/ neuter) forms. */
export function conjugate(verb: Verb, tense: Tense, negative = false): FormRow[] {
  return PRONOUNS.map((pronoun, person) => {
    const genders: ("m" | "f" | "n")[] =
      tense !== "past" ? ["m"] : person === 2 || person === 5 ? ["m", "f", "n"] : ["m", "f"];
    return {
      person,
      pronoun,
      forms: genders.map((g) => standalone(verb, tense, person, g, negative)),
      afterPronoun: genders.map((g) => phraseAfterPronoun(verb, tense, person, g, negative)),
    };
  });
}

export const TENSE_LABEL: Record<Tense, { en: string; bs: string }> = {
  present: { en: "Present", bs: "prezent" },
  past: { en: "Past", bs: "perfekt" },
  future: { en: "Future", bs: "futur I" },
};

/** Which of the three present-tense families a verb belongs to, by its 1sg ending. */
export function presentGroup(verb: Verb): "-am" | "-im" | "-em" | "irregular" {
  if (verb.present) return "irregular";
  if (verb.p1.endsWith("am")) return "-am";
  if (verb.p1.endsWith("im")) return "-im";
  return "-em";
}
