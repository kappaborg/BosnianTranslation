import type { GrammarTopic } from "@/lib/types";

export const verbAspect: GrammarTopic = {
  id: "verb-aspect",
  title: "Verb aspect: doing and getting done",
  bsTitle: "Glagolski vid",
  level: "A2",
  group: "Verbs & tenses",
  summary: "Choose between the two verbs of a pair: one for the activity, one for the finished result.",
  blocks: [
    {
      k: "p",
      text: "Almost every Bosnian verb comes as a pair. The **imperfective** verb shows an action as a process: ongoing, repeated, or without a stated end. The **perfective** verb shows one whole, completed act. English makes this difference with tenses (**I was writing** and **I wrote it**); Bosnian makes it with two different verbs.",
    },
    {
      k: "examples",
      items: [
        { bs: "*Pisao* sam pismo.", en: "I was writing a letter.", note: "imperfective: the activity" },
        { bs: "*Napisao* sam pismo.", en: "I wrote the letter.", note: "perfective: it is finished" },
        { bs: "Amra je *čitala* cijeli dan.", en: "Amra read all day.", note: "imperfective: how long" },
        { bs: "Amra je *pročitala* knjigu.", en: "Amra has read the book.", note: "perfective: the whole book" },
      ],
    },
    { k: "h", text: "Common pairs" },
    {
      k: "table",
      head: ["Imperfective", "Perfective", "Meaning"],
      bsCols: [0, 1],
      rows: [
        ["pisati", "*na*pisati", "write"],
        ["čitati", "*pro*čitati", "read"],
        ["piti", "*po*piti", "drink"],
        ["jesti", "*po*jesti", "eat"],
        ["učiti", "*na*učiti", "learn"],
        ["raditi", "*u*raditi", "do"],
        ["kup*ova*ti", "kup*i*ti", "buy"],
        ["da*va*ti", "dati", "give"],
        ["tražiti", "naći", "look for / find"],
        ["sjediti", "sjesti", "be sitting / sit down"],
      ],
    },
    { k: "h", text: "How pairs are made" },
    {
      k: "p",
      text: "Most often a prefix turns an imperfective verb into its perfective partner: {pisati → napisati}, {čitati → pročitati}, {piti → popiti}. Some pairs differ in the middle of the word instead, and then the longer verb is the imperfective one: {kupovati → kupiti}, {davati → dati}. A few pairs are two unrelated words: {tražiti → naći}, {govoriti → reći}. There is no rule that predicts the prefix, so learn each verb together with its partner.",
    },
    { k: "h", text: "In the past" },
    {
      k: "p",
      text: "Use the imperfective verb for duration, repetition and background: what was going on. Use the perfective verb for a single event that was completed: what got done. Certain time words point to one or the other.",
    },
    {
      k: "table",
      head: ["With the imperfective", "With the perfective"],
      bsCols: [0, 1],
      rows: [
        ["svaki dan (every day)", "jučer u pet (yesterday at five)"],
        ["često (often)", "odjednom (suddenly)"],
        ["uvijek (always)", "već (already)"],
        ["dugo (for a long time)", "napokon (finally)"],
        ["cijeli dan (all day)", "za pet minuta (within five minutes)"],
      ],
    },
    { k: "h", text: "In the future" },
    {
      k: "p",
      text: "The same choice applies. {Sutra ću čitati} says how you will spend your time. {Sutra ću pročitati knjigu} promises that the book will be finished.",
    },
    { k: "h", text: "In the present" },
    {
      k: "p",
      text: "Something happening now is by definition not finished, so **now** always takes the imperfective verb: {Pišem pismo}. The present of a perfective verb appears only after words like {da}, {kad}, {ako} and {čim}, where it points to a completed act still to come.",
    },
    {
      k: "examples",
      items: [
        { bs: "Sada *pišem* pismo.", en: "I am writing a letter now." },
        { bs: "Moram da *napišem* pismo.", en: "I have to write the letter." },
        { bs: "Kad *dođem*, javit ću ti.", en: "When I arrive, I will let you know." },
        { bs: "Ako *kupim* kartu, idem s vama.", en: "If I buy a ticket, I am going with you." },
      ],
    },
    {
      k: "tip",
      title: "A quick test",
      text: "If the sentence answers **how long?** or **how often?**, choose the imperfective verb. If it answers **what got done?**, choose the perfective one.",
    },
  ],
  exercises: [
    {
      t: "choice", q: "The action is happening now. Choose the verb.", bs: "Sada ___ pismo.",
      options: ["pišem", "napišem"], a: 0,
      why: "An action in progress now always takes the imperfective verb.",
    },
    {
      t: "choice", q: "The whole book got read. Choose the verb.", bs: "Jučer sam ___ cijelu knjigu.",
      options: ["čitao", "pročitao"], a: 1,
      why: "A completed whole calls for the perfective: pročitao.",
    },
    {
      t: "choice", q: "The cooking was in progress when the phone rang. Choose the verb.", bs: "Dok sam ___ večeru, zazvonio je telefon.",
      options: ["kuhao", "skuhao"], a: 0,
      why: "Background action in progress: imperfective kuhao.",
    },
    {
      t: "fill", s: "Jučer sam ___ novi telefon.", hint: "kupovati / kupiti", a: ["kupio", "kupila"], en: "Yesterday I bought a new phone.",
      why: "One completed purchase: perfective kupiti → kupio, kupila.",
    },
    {
      t: "fill", s: "Moram ___ ovo pismo danas.", hint: "pisati / napisati", a: ["napisati"], en: "I have to get this letter written today.",
      why: "The goal is the finished letter: perfective napisati.",
    },
    {
      t: "fill", s: "Često ___ hljeb u ovoj pekari.", hint: "kupovati / kupiti", a: ["kupujem"], en: "I often buy bread at this bakery.",
      why: "Često signals repetition: imperfective kupovati → kupujem.",
    },
    {
      t: "fill", s: "Već smo ___ kafu.", hint: "piti / popiti", a: ["popili", "popile"], en: "We have already finished our coffee.",
      why: "Već with a finished result: perfective popiti.",
    },
    {
      t: "build", en: "I read the whole book.",
      a: "[Pročitao sam cijelu knjigu|Cijelu knjigu sam pročitao|Cijelu sam knjigu pročitao]", extra: ["je", "pročitati"],
      why: "The whole book is finished: perfective pročitao.",
    },
    {
      t: "build", en: "She was writing a letter all day.", a: "[Cijeli dan je pisala pismo|Pisala je pismo cijeli dan|Pismo je pisala cijeli dan|Cijeli je dan pisala pismo]", extra: ["napisala", "sam"],
      why: "Cijeli dan measures duration, so the verb is imperfective: pisala.",
    },
    {
      t: "build", en: "We will buy the tickets tomorrow.", a: "[Sutra ćemo kupiti karte|Karte ćemo kupiti sutra|Karte ćemo sutra kupiti]", extra: ["će", "kupili"],
      why: "One completed purchase in the future: perfective kupiti.",
    },
    {
      t: "translate", to: "bs", q: "I am writing a letter.", a: ["(Ja) pišem pismo"],
      why: "Happening now: imperfective pisati → pišem.",
    },
    {
      t: "translate", to: "bs", q: "He ate everything.",
      a: ["On je [sve pojeo|pojeo sve]", "Pojeo je sve", "Sve je pojeo"],
      why: "Everything is gone, so the verb is perfective: pojesti → pojeo.",
    },
    {
      t: "translate", to: "bs", q: "I wrote the letter yesterday.",
      a: [
        "Jučer sam [napisao|napisala|pisao|pisala] pismo", "[Napisao|Napisala|Pisao|Pisala] sam pismo jučer",
        "Ja sam jučer [napisao|napisala|pisao|pisala] pismo", "Ja sam [napisao|napisala|pisao|pisala] pismo jučer",
        "Pismo sam [napisao|napisala|pisao|pisala] jučer",
      ],
      why: "Napisao (napisala) says the letter was finished; pisao would only say you spent time on it.",
    },
    {
      t: "translate", to: "en", q: "Učio sam cijeli dan.",
      a: ["I [studied|was studying|learned|was learning] [all day|all day long|the whole day]", "I have been studying [all day|the whole day]"],
    },
    {
      t: "translate", to: "en", q: "Jesi li pročitala knjigu?",
      a: ["[Have you read|Did you read|Have you finished|Did you finish] the book", "[Have you finished|Did you finish] reading the book"],
    },
    {
      t: "match", q: "Match each perfective verb to its meaning.",
      pairs: [["napisati", "to finish writing"], ["pročitati", "to read through"], ["popiti", "to drink up"], ["pojesti", "to eat up"], ["naučiti", "to learn fully"]],
    },
  ],
};
