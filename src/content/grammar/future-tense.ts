import type { GrammarTopic } from "@/lib/types";

export const futureTense: GrammarTopic = {
  id: "future-tense",
  title: "Future tense",
  bsTitle: "Futur I",
  level: "A2",
  group: "Verbs & tenses",
  summary: "Say what you will do, make plans and promises, and ask others about theirs.",
  blocks: [
    {
      k: "p",
      text: "The future is the easiest tense to build: a short form of {htjeti} plus the infinitive. Only the short word changes with the person. {Ja ću raditi} covers **I will work**, **I am going to work** and **I will be working**.",
    },
    {
      k: "table",
      head: ["Person", "Short verb", "Example"],
      bsCols: [1, 2],
      rows: [
        ["ja (I)", "ću", "ja *ću* raditi"],
        ["ti (you)", "ćeš", "ti *ćeš* raditi"],
        ["on, ona, ono (he, she, it)", "će", "ona *će* raditi"],
        ["mi (we)", "ćemo", "mi *ćemo* raditi"],
        ["vi (you, plural or formal)", "ćete", "vi *ćete* raditi"],
        ["oni, one, ona (they)", "će", "oni *će* raditi"],
      ],
    },
    { k: "h", text: "Two word orders" },
    {
      k: "p",
      text: "{Ću, ćeš, će…} are short, unstressed words and cannot open a sentence. If something else comes first (a pronoun, a name, a time word), the short verb follows it and the infinitive stays whole: {Sutra ću raditi}. If you start with the verb itself, the infinitive loses its final {-i} and the short verb follows as a separate word: {Radit ću}. It is pronounced as one word, like “radiću”.",
    },
    {
      k: "table",
      head: ["Something else first", "Verb first"],
      bsCols: [0, 1],
      rows: [
        ["Ja *ću* raditi.", "*Radit ću*."],
        ["Sutra *ćemo* pisati.", "*Pisat ćemo* sutra."],
        ["Amra *će* kuhati.", "*Kuhat će*."],
        ["Mi *ćemo* ići.", "*Ići ćemo*."],
        ["Oni *će* doći.", "*Doći će*."],
      ],
    },
    {
      k: "tip",
      title: "Verbs in -ći stay whole",
      text: "Only infinitives in {-ti} lose the {-i}. Infinitives in {-ći} never change: {Ići ću}, {Doći ćeš}, {Moći ćemo}, {Naći će}.",
    },
    { k: "conj", verb: "raditi", tense: "future" },
    { k: "conj", verb: "ići", tense: "future" },
    { k: "h", text: "Saying no" },
    {
      k: "p",
      text: "{Ne} fuses with the short verb: {neću, nećeš, neće, nećemo, nećete, neće}. These are full words, so they can start a sentence, and the infinitive always stays whole: {Neću raditi sutra}. {Amra neće doći}.",
    },
    { k: "h", text: "Asking" },
    {
      k: "p",
      text: "For a yes/no question use the long form with {li}, or {Da li} with the short form: {Hoćeš li doći?} and {Da li ćeš doći?} mean the same. After a question word the short verb follows directly: {Šta ćeš raditi? Kada će doći?}",
    },
    {
      k: "table",
      head: ["Person", "Long form + li", "Da li + short form"],
      bsCols: [1, 2],
      rows: [
        ["ja", "*Hoću li* doći?", "*Da li ću* doći?"],
        ["ti", "*Hoćeš li* doći?", "*Da li ćeš* doći?"],
        ["on, ona, ono", "*Hoće li* doći?", "*Da li će* doći?"],
        ["mi", "*Hoćemo li* doći?", "*Da li ćemo* doći?"],
        ["vi", "*Hoćete li* doći?", "*Da li ćete* doći?"],
        ["oni, one, ona", "*Hoće li* doći?", "*Da li će* doći?"],
      ],
    },
    { k: "h", text: "With se, and the future of biti" },
    {
      k: "p",
      text: "{Se} comes straight after the short verb: {Vratit ću se} or {Ja ću se vratiti} (I will come back). {Biti} is regular in the future: {Bit ću kod kuće} (I will be at home), {Bit će dobro} (It will be fine), {Sutra će biti sunčano} (It will be sunny tomorrow).",
    },
    {
      k: "examples",
      items: [
        { bs: "Sutra *ću učiti* bosanski.", en: "Tomorrow I will study Bosnian." },
        { bs: "*Putovat ćemo* u Mostar.", en: "We will travel to Mostar." },
        { bs: "Šta *ćeš raditi* večeras?", en: "What will you do tonight?" },
        { bs: "Emir *neće doći*.", en: "Emir will not come." },
        { bs: "*Hoćete li biti* kod kuće?", en: "Will you be at home?", note: "vi: formal or plural" },
        { bs: "Uskoro *ćemo se vidjeti*.", en: "We will see each other soon." },
        { bs: "*Bit će* dobro.", en: "It will be fine." },
      ],
    },
    {
      k: "table",
      caption: "Time words for the future",
      head: ["Bosnian", "English"],
      bsCols: [0],
      rows: [
        ["sutra", "tomorrow"],
        ["prekosutra", "the day after tomorrow"],
        ["večeras", "tonight, this evening"],
        ["uskoro", "soon"],
        ["sljedeće sedmice", "next week"],
        ["sljedeće godine", "next year"],
        ["za dva dana", "in two days"],
      ],
    },
    {
      k: "tip",
      title: "Present for fixed plans",
      text: "As in English, the present tense with a time word often does the job for arranged plans: {Sutra idem u Mostar} (I am going to Mostar tomorrow).",
    },
  ],
  exercises: [
    {
      t: "choice", q: "Choose the short verb that goes with mi.", bs: "Mi ___ putovati u Mostar.",
      options: ["ću", "ćeš", "ćemo", "ćete"], a: 2,
      why: "The we-form is ćemo.",
    },
    {
      t: "choice", q: "Which sentence is written correctly?",
      options: ["Radit ću sutra.", "Raditi ću sutra.", "Ću raditi sutra.", "Sutra raditi ću."], a: 0,
      why: "Verb first: -ti loses its i, and ću follows as a separate word.",
    },
    {
      t: "choice", q: "Which sentence means “Will you come?”",
      options: ["Hoćeš li doći?", "Ćeš li doći?", "Hoćeš doći li?", "Li ćeš doći?"], a: 0,
      why: "Before li you need the long form: hoćeš li.",
    },
    {
      t: "fill", s: "Ja ___ učiti bosanski.", hint: "short verb for ja", a: ["ću"], en: "I will study Bosnian.",
      why: "The I-form of the short verb is ću.",
    },
    {
      t: "fill", s: "___ ćemo pismo.", hint: "pisati", a: ["Pisat"], en: "We will write a letter.",
      why: "At the start of the sentence the infinitive loses its -i: Pisat ćemo.",
    },
    {
      t: "fill", s: "___ ću u školu.", hint: "ići", a: ["Ići"], en: "I will go to school.",
      why: "Infinitives in -ći do not change: Ići ću.",
    },
    {
      t: "fill", s: "Amra ___ raditi sutra.", hint: "negative short verb", a: ["neće"], en: "Amra will not work tomorrow.",
      why: "ne + će = neće.",
    },
    {
      t: "fill", s: "Vratit ću ___ uskoro.", hint: "vratiti se", a: ["se"], en: "I will come back soon.",
      why: "se comes straight after the short verb: Vratit ću se.",
    },
    {
      t: "build", en: "I will work tomorrow.", a: "Sutra ću raditi", extra: ["će", "radiš"],
      why: "ću is second; because sutra comes first, the infinitive stays whole.",
    },
    {
      t: "build", en: "We will go to Sarajevo.",
      a: "[Mi ćemo ići u Sarajevo|Ići ćemo u Sarajevo|U Sarajevo ćemo ići]", extra: ["ću", "idem"],
      why: "ćemo follows the first word; the infinitive ići stays whole.",
    },
    {
      t: "build", en: "She will not come tonight.",
      a: "[(Ona) neće doći večeras|(Ona) večeras neće doći|Večeras (ona) neće doći]", extra: ["nećeš", "dođe"],
      why: "The negative form for ona is neće.",
    },
    {
      t: "build", en: "What will you do tomorrow?", a: "Šta ćeš [raditi sutra|sutra raditi]", extra: ["će", "radim"],
      why: "After a question word the short verb follows directly: Šta ćeš…",
    },
    {
      t: "build", en: "I will be at home.", a: "Bit ću kod kuće", extra: ["sam", "će"],
      why: "biti → Bit ću when the verb comes first.",
    },
    {
      t: "translate", to: "bs", q: "I will read a book.",
      a: ["Ja ću [čitati|pročitati] knjigu", "[Čitat|Pročitat] ću knjigu", "Knjigu ću [čitati|pročitati]"],
      why: "Verb first: Čitat ću. Pronoun first: Ja ću čitati.",
    },
    {
      t: "translate", to: "bs", q: "They will not come tomorrow.",
      a: ["[Oni|One] neće doći sutra", "Neće doći sutra", "[Oni|One] sutra neće doći", "Sutra neće doći"],
      why: "neće is the negative for they, and it can open the sentence.",
    },
    {
      t: "translate", to: "bs", q: "Will you be at home?",
      a: ["Hoćeš li biti kod kuće", "Da li ćeš biti kod kuće", "Hoćete li biti kod kuće", "Da li ćete biti kod kuće"],
      why: "Hoćeš li… or Da li ćeš… plus the infinitive.",
    },
    {
      t: "translate", to: "bs", q: "We will travel next week.",
      a: [
        "Mi ćemo putovati [sljedeće|iduće|naredne] sedmice", "Putovat ćemo [sljedeće|iduće|naredne] sedmice",
        "[Sljedeće|Iduće|Naredne] sedmice ćemo putovati", "Mi ćemo [sljedeće|iduće|naredne] sedmice putovati",
      ],
      why: "Verb first: Putovat ćemo. Time first: Sljedeće sedmice ćemo putovati.",
    },
    {
      t: "translate", to: "en", q: "Sutra ću raditi.",
      a: [
        "[Tomorrow I will work|I will work tomorrow]", "[Tomorrow I will be working|I will be working tomorrow]",
        "[Tomorrow I am going to work|I am going to work tomorrow]",
      ],
    },
    {
      t: "translate", to: "en", q: "Hoćeš li doći večeras?",
      a: ["Will you come [tonight|this evening]", "Are you coming [tonight|this evening]", "Are you going to come [tonight|this evening]"],
    },
    {
      t: "match", q: "Match each form to its meaning.",
      pairs: [["ja ću", "I will"], ["ti ćeš", "you will"], ["mi ćemo", "we will"], ["vi ćete", "you all will"], ["neću", "I will not"]],
    },
  ],
};
