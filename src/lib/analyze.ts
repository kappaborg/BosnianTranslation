/**
 * Recognises verb and noun forms in Bosnian text, using the same engines as
 * the grammar tables. Used by the translator to explain what a sentence is made of.
 */
import { CASES, NOUNS } from "./nouns";
import { slug } from "./slug";
import { normalize } from "./text";
import { participle, present, VERBS } from "./verbs";

export interface FormNote {
  form: string;
  /** e.g. "present, we-form of raditi (to work)" */
  text: string;
  base: string;
  href: string;
}

const PERSON = ["I", "you", "he/she/it", "we", "you (pl.)", "they"];
const INDEX = new Map<string, FormNote[]>();

function add(form: string, note: Omit<FormNote, "form">) {
  const key = form.toLowerCase();
  const list = INDEX.get(key) ?? [];
  if (!list.some((item) => item.text === note.text)) list.push({ form: key, ...note });
  INDEX.set(key, list);
}

for (const verb of VERBS) {
  const bare = verb.inf.replace(/ se$/, "");
  const href = `/grammar/verbs/${slug(verb.inf)}`;
  const label = `${verb.inf} (${verb.en})`;
  add(bare, { text: `infinitive: ${label}`, base: verb.inf, href });
  const forms = present(verb);
  const byForm = new Map<string, number[]>();
  forms.forEach((form, person) => byForm.set(form, [...(byForm.get(form) ?? []), person]));
  for (const [form, persons] of byForm) {
    add(form, { text: `present, ${persons.map((p) => PERSON[p]).join(" or ")} form of ${label}`, base: verb.inf, href });
  }
  const part = participle(verb);
  add(part.sg[0], { text: `past participle (masculine) of ${label}`, base: verb.inf, href });
  add(part.sg[1], { text: `past participle (feminine, or neuter plural) of ${label}`, base: verb.inf, href });
  add(part.sg[2], { text: `past participle (neuter) of ${label}`, base: verb.inf, href });
  add(part.pl[0], { text: `past participle (plural, masculine or mixed) of ${label}`, base: verb.inf, href });
  add(part.pl[1], { text: `past participle (plural, feminine) of ${label}`, base: verb.inf, href });
}

for (const [form, person] of [["ću", 0], ["ćeš", 1], ["će", 2], ["ćemo", 3], ["ćete", 4]] as const) {
  add(form, { text: `future marker (${person === 2 ? "he/she/it or they" : PERSON[person]}): comes with an infinitive`, base: "futur I", href: "/grammar/future-tense" });
}
for (const form of ["nisam", "nisi", "nije", "nismo", "niste", "nisu"]) {
  add(form, { text: "negative of biti (to be)", base: "biti", href: "/grammar/pronouns-biti" });
}
add("se", { text: "reflexive word: belongs to the verb", base: "se", href: "/grammar/reflexive-verbs" });
add("li", { text: "question word: turns the sentence into a yes/no question", base: "li", href: "/grammar/negation-questions" });

for (const noun of NOUNS) {
  for (const [number, forms] of [["singular", noun.sg], ["plural", noun.pl]] as const) {
    const byForm = new Map<string, string[]>();
    forms.forEach((form, i) => byForm.set(form, [...(byForm.get(form) ?? []), CASES[i].name.toLowerCase()]));
    for (const [form, cases] of byForm) {
      add(form, { text: `${cases.join(" / ")} ${number} of ${noun.nom} (${noun.en})`, base: noun.nom, href: "/grammar/nouns" });
    }
  }
}

/** Notes for every recognised word in the text, in order, without repeats. */
export function analyze(text: string): FormNote[] {
  const seen = new Set<string>();
  const out: FormNote[] = [];
  for (const word of normalize(text).split(" ")) {
    if (!word || seen.has(word)) continue;
    seen.add(word);
    const notes = INDEX.get(word);
    if (notes) out.push(...notes.slice(0, 3));
  }
  return out;
}
