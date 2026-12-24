import type { GrammarTopic } from "@/lib/types";

export const modalVerbs: GrammarTopic = {
  id: "modal-verbs",
  title: "Can, must, want",
  bsTitle: "Modalni glagoli",
  level: "A2",
  group: "Verbs & tenses",
  summary: "Say what you can, must, want and are allowed to do, and ask for things politely.",
  blocks: [
    {
      k: "p",
      text: "Modal verbs do not describe an action themselves; they say how you stand towards one: able, obliged, willing, allowed. The modal takes the person ending and the action follows in the infinitive: {Mogu doći} (I can come).",
    },
    {
      k: "table",
      head: ["Infinitive", "I-form", "Meaning"],
      bsCols: [0, 1],
      rows: [
        ["moći", "mogu", "can, to be able to"],
        ["morati", "moram", "must, to have to"],
        ["htjeti", "hoću", "to want"],
        ["željeti", "želim", "to wish, would like"],
        ["trebati", "trebam", "to need, should"],
        ["smjeti", "smijem", "may, to be allowed to"],
        ["znati", "znam", "to know how to"],
      ],
    },
    { k: "conj", verb: "moći", tense: "present" },
    { k: "conj", verb: "morati", tense: "present" },
    { k: "h", text: "Modal plus infinitive" },
    {
      k: "examples",
      items: [
        { bs: "*Mogu* doći sutra.", en: "I can come tomorrow." },
        { bs: "*Moramo* učiti.", en: "We have to study." },
        { bs: "*Želim* piti kafu.", en: "I want to drink coffee." },
        { bs: "*Znaš* li plivati?", en: "Do you know how to swim?" },
        { bs: "*Smijem* li ući?", en: "May I come in?" },
        { bs: "*Trebaš* se odmoriti.", en: "You should rest." },
      ],
    },
    { k: "h", text: "Modal plus da" },
    {
      k: "p",
      text: "You will hear a second pattern just as often: the modal, then {da}, then the present tense. Both verbs take the same person: {Moram da radim} means the same as {Moram raditi}. Standard Bosnian prefers the infinitive, so use it when you write, but expect both.",
    },
    {
      k: "table",
      head: ["With the infinitive", "With da + present"],
      bsCols: [0, 1],
      rows: [
        ["Mogu *doći*.", "Mogu *da dođem*."],
        ["Moraš *učiti*.", "Moraš *da učiš*."],
        ["Želimo *putovati*.", "Želimo *da putujemo*."],
      ],
    },
    {
      k: "tip",
      title: "Two different people",
      text: "When the person who wants and the person who acts are different, only {da} works: {Želim da dođeš} (I want you to come).",
    },
    { k: "h", text: "Saying no" },
    {
      k: "table",
      head: ["Bosnian", "English"],
      bsCols: [0],
      rows: [
        ["*ne mogu*", "I cannot"],
        ["*ne moram*", "I do not have to"],
        ["*ne smijem*", "I must not, I am not allowed to"],
        ["*neću*", "I do not want to, I will not"],
        ["*ne znam*", "I do not know how to"],
      ],
    },
    {
      k: "tip",
      title: "Ne moram is not “must not”",
      text: "{Ne moraš čekati} means **you do not have to wait**. To forbid something, use {smjeti}: {Ne smiješ čekati} means **you must not wait**.",
    },
    { k: "h", text: "Asking politely" },
    {
      k: "p",
      text: "Questions with {moći} are the everyday way to ask for something. {Htio bih} (said by a man) or {Htjela bih} (said by a woman) means **I would like** and is softer than {hoću}.",
    },
    {
      k: "examples",
      items: [
        { bs: "*Mogu li* dobiti kafu?", en: "Can I get a coffee?" },
        { bs: "*Možete li* mi pomoći?", en: "Can you help me?", note: "formal or plural" },
        { bs: "*Možeš li* ponoviti?", en: "Can you repeat that?" },
        { bs: "*Htjela bih* čaj, molim.", en: "I would like tea, please.", note: "a woman speaking" },
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "Which sentence means “You must not smoke here”?",
      options: ["Ne smiješ pušiti ovdje.", "Ne moraš pušiti ovdje.", "Ne znaš pušiti ovdje.", "Ne želiš pušiti ovdje."], a: 0,
      why: "Prohibition uses ne smjeti. Ne moraš means “you do not have to”.",
    },
    {
      t: "choice", q: "What does this sentence mean?", bs: "Ne moram raditi sutra.", optLang: "en",
      options: ["I do not have to work tomorrow.", "I must not work tomorrow.", "I cannot work tomorrow.", "I do not want to work tomorrow."], a: 0,
      why: "ne morati = not to have to.",
    },
    {
      t: "fill", s: "Mi ___ učiti večeras.", hint: "morati", a: ["moramo"], en: "We have to study tonight.",
      why: "morati → moram; the we-form adds -mo: moramo.",
    },
    {
      t: "fill", s: "Djeca ne ___ gledati taj film.", hint: "smjeti", a: ["smiju"], en: "The children are not allowed to watch that film.",
      why: "smjeti → smijem; the they-form is smiju.",
    },
    {
      t: "fill", s: "Moram da ___.", hint: "raditi", a: ["radim"], en: "I have to work.",
      why: "After da the second verb is in the present, in the same person as the modal.",
    },
    {
      t: "fill", s: "___ li mi pomoći?", hint: "moći, vi", a: ["Možete"], en: "Can you help me? (formal)",
      why: "The vi-form of moći is možete.",
    },
    {
      t: "build", en: "I can come tomorrow.", a: "[Mogu doći sutra|Sutra mogu doći|Mogu sutra doći]", extra: ["može", "dođem"],
      why: "Modal in the I-form, then the infinitive: mogu doći.",
    },
    {
      t: "build", en: "We have to buy bread.", a: "Moramo kupiti hljeb", extra: ["moraju", "kupimo"],
      why: "moramo + infinitive kupiti.",
    },
    {
      t: "build", en: "Can I get a coffee?", a: "Mogu li dobiti kafu", extra: ["možeš", "kafa"],
      why: "Verb + li makes the question; the object is accusative: kafu.",
    },
    {
      t: "build", en: "She does not want to wait.", a: "(Ona) ne želi čekati", extra: ["želim", "čeka"],
      why: "ne goes in front of the modal, not the infinitive.",
    },
    {
      t: "translate", to: "bs", q: "I have to go.",
      a: ["(Ja) moram ići", "(Ja) moram da idem"],
      why: "moram + infinitive, or moram da + present.",
    },
    {
      t: "translate", to: "bs", q: "Can you help me?",
      a: [
        "[Možeš|Možete] li mi pomoći", "Da li mi [možeš|možete] pomoći",
        "Možeš li da mi pomogneš", "Možete li da mi pomognete",
      ],
      why: "Možeš li… to a friend, Možete li… formally.",
    },
    {
      t: "translate", to: "bs", q: "We cannot come.",
      a: ["(Mi) ne možemo doći", "(Mi) ne možemo da dođemo"],
    },
    {
      t: "translate", to: "en", q: "Želim učiti bosanski.",
      a: ["I [want|wish|would like] to [learn|study] Bosnian"],
    },
    {
      t: "translate", to: "en", q: "Ne smiješ kasniti.",
      a: ["You must not be late", "You [cannot|may not] be late", "You are not allowed to be late"],
    },
    {
      t: "match", q: "Match each form to its meaning.",
      pairs: [["mogu", "I can"], ["moram", "I must"], ["želim", "I want"], ["smijem", "I am allowed to"], ["znam", "I know how to"]],
    },
  ],
};
