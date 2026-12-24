import type { GrammarTopic } from "@/lib/types";

export const pronounsBiti: GrammarTopic = {
  id: "pronouns-biti",
  title: "Pronouns and the verb to be",
  bsTitle: "Lične zamjenice i glagol biti",
  level: "A1",
  group: "Sounds & basics",
  summary: "Say who you are, where you are from and what something is.",
  blocks: [
    {
      k: "p",
      text: "The personal pronouns and the verb {biti} (to be) are the first tools you need. With them you can introduce yourself, describe people and ask simple questions.",
    },
    { k: "h", text: "Personal pronouns" },
    {
      k: "table",
      head: ["Singular", "", "Plural", ""],
      bsCols: [0, 2],
      rows: [
        ["ja", "I", "mi", "we"],
        ["ti", "you (one person, informal)", "vi", "you (several people, or one person formally)"],
        ["on", "he", "oni", "they (men, or a mixed group)"],
        ["ona", "she", "one", "they (women)"],
        ["ono", "it", "ona", "they (neuter)"],
      ],
    },
    {
      k: "tip",
      title: "Ti or vi?",
      text: "Use {ti} with friends, family, children and people your own age in relaxed settings. Use {vi} with strangers, older people and in shops and offices. If you are not sure, say {vi}: nobody is offended by politeness.",
    },
    { k: "h", text: "The short forms of biti" },
    { k: "conj", verb: "biti", tense: "present" },
    {
      k: "p",
      text: "These short forms are unstressed and lean on the word before them, so they can never start a sentence. They sit in second place: {Ja sam student} or {Student sam}, but never {Sam student}.",
    },
    {
      k: "examples",
      items: [
        { bs: "Ja *sam* Amra.", en: "I am Amra." },
        { bs: "Ti *si* moj prijatelj.", en: "You are my friend." },
        { bs: "On *je* učitelj.", en: "He is a teacher." },
        { bs: "Ona *je* iz Mostara.", en: "She is from Mostar." },
        { bs: "Mi *smo* studenti.", en: "We are students." },
        { bs: "Vi *ste* iz Engleske?", en: "You are from England?" },
        { bs: "Oni *su* kod kuće.", en: "They are at home." },
      ],
    },
    {
      k: "tip",
      title: "No a, no the",
      text: "Bosnian has no articles. {Ja sam student} means **I am a student**, and {Student je ovdje} can mean **a student** or **the student** is here.",
    },
    {
      k: "tip",
      title: "Dropping the pronoun",
      text: "The verb already shows the person, so the pronoun is often left out: {Student sam}, {Iz Bosne smo}. Keep the pronoun when you want to stress or contrast it: {Ja sam student, a on je učitelj}.",
    },
    { k: "h", text: "Long forms and the negative" },
    {
      k: "p",
      text: "{Biti} also has long, stressed forms. Use them for short answers, for emphasis and to open a question. The negative forms are full words too, so both can stand first in a sentence.",
    },
    {
      k: "table",
      head: ["Person", "Short", "Long", "Negative"],
      bsCols: [1, 2, 3],
      rows: [
        ["ja", "sam", "jesam", "nisam"],
        ["ti", "si", "jesi", "nisi"],
        ["on, ona, ono", "je", "jeste (jest)", "nije"],
        ["mi", "smo", "jesmo", "nismo"],
        ["vi", "ste", "jeste", "niste"],
        ["oni, one, ona", "su", "jesu", "nisu"],
      ],
    },
    { k: "h", text: "Asking questions" },
    {
      k: "p",
      text: "There are two ways to ask a yes or no question. Start with {Da li} and the short form: {Da li si student?} Or start with the long form and {li}: {Jesi li student?} For he, she and it the second pattern uses plain {je}: {Je li ona kod kuće?}",
    },
    {
      k: "examples",
      items: [
        { bs: "*Da li si* umoran? — *Jesam*.", en: "Are you tired? — I am.", note: "said to a man; to a woman: umorna" },
        { bs: "*Jeste li* vi gospodin Hadžić? — *Nisam*.", en: "Are you Mr Hadžić? — I am not." },
        { bs: "*Je li* ona kod kuće? — *Nije*.", en: "Is she at home? — She is not." },
        { bs: "*Jesu li* oni iz Bosne? — *Jesu*.", en: "Are they from Bosnia? — They are." },
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "Choose the form that goes with ja.", bs: "Ja ___ student.",
      options: ["sam", "si", "je", "smo"], a: 0,
      why: "ja → sam.",
    },
    {
      t: "choice", q: "Which pronoun do you use for a shop assistant you do not know?",
      options: ["ti", "vi", "on", "mi"], a: 1,
      why: "{vi} is the polite form for one person as well as the plural.",
    },
    {
      t: "fill", s: "Ona ___ učiteljica.", hint: "biti", a: ["je"], en: "She is a teacher.",
      why: "on, ona, ono → je.",
    },
    {
      t: "fill", s: "Vi ___ iz Engleske.", hint: "biti", a: ["ste"], en: "You are from England.",
      why: "vi → ste.",
    },
    {
      t: "fill", s: "Ja ___ umoran.", hint: "biti, negative", a: ["nisam"], en: "I am not tired.",
      why: "The negative of {sam} is one word: {nisam}.",
    },
    {
      t: "fill", s: "Amra ___ iz Sarajeva, ona je iz Tuzle.", hint: "biti, negative", a: ["nije"],
      en: "Amra is not from Sarajevo, she is from Tuzla.",
      why: "The negative of {je} is {nije}.",
    },
    {
      t: "choice", q: "Which sentence is correct?",
      options: ["Sam student.", "Student sam.", "Sam ja student."], a: 1,
      why: "The short forms cannot start a sentence. They come second: {Student sam}.",
    },
    {
      t: "choice", q: "Choose the short answer “Yes, I am.”", bs: "Jesi li ti Emir?",
      options: ["Sam.", "Jesi.", "Jesam.", "Je."], a: 2,
      why: "Short answers use the long form: {Jesam}.",
    },
    {
      t: "build", en: "I am from Bosnia.", a: "[Ja sam iz Bosne|Iz Bosne sam]", extra: ["si", "Bosna"],
      why: "{sam} goes in second place, right after {ja}.",
    },
    {
      t: "build", en: "Are you a student?", a: "Da li si student", extra: ["je", "sam"],
      why: "{Da li} + short form opens a yes or no question.",
    },
    {
      t: "build", en: "We are not tired.", a: "(Mi) nismo umorni", extra: ["niste", "umoran"],
      why: "mi → nismo, and the adjective is plural: umorni.",
    },
    {
      t: "translate", to: "bs", q: "He is a teacher.",
      a: ["On je [učitelj|nastavnik|profesor]", "[Učitelj|Nastavnik|Profesor] je"],
    },
    {
      t: "translate", to: "bs", q: "I am not a student.",
      a: ["(Ja) nisam [student|studentica|studentkinja]"],
      why: "{nisam} is a full word, so it can start the sentence.",
    },
    {
      t: "translate", to: "bs", q: "Are they from Mostar?",
      a: ["[Da li su|Jesu li] [|oni |one ]iz Mostara"],
      why: "Either {Da li su…?} or {Jesu li…?}",
    },
    {
      t: "translate", to: "en", q: "Mi smo iz Engleske.",
      a: ["We are from England"],
    },
    {
      t: "translate", to: "en", q: "Nisu kod kuće.",
      a: ["They are not [at home|home]"],
    },
  ],
};
