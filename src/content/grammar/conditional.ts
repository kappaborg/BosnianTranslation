import type { GrammarTopic } from "@/lib/types";

export const conditional: GrammarTopic = {
  id: "conditional",
  title: "Conditional: would",
  bsTitle: "Kondicional",
  level: "B1",
  group: "Verbs & tenses",
  summary: "Order politely, talk about wishes, and build if-sentences about what would happen.",
  blocks: [
    {
      k: "p",
      text: "The conditional is the Bosnian **would**. You already know its second half: it is the same participle as in the past tense ({radio, radila, radili}). In place of {sam, si, je} it uses a special short verb: {bih, bi, bi, bismo, biste, bi}.",
    },
    {
      k: "table",
      head: ["Person", "Short verb", "A man says", "A woman says"],
      bsCols: [1, 2, 3],
      rows: [
        ["ja (I)", "bih", "ja *bih* radio", "ja *bih* radila"],
        ["ti (you)", "bi", "ti *bi* radio", "ti *bi* radila"],
        ["on, ona (he, she)", "bi", "on *bi* radio", "ona *bi* radila"],
        ["mi (we)", "bismo", "mi *bismo* radili", "mi *bismo* radile"],
        ["vi (you, plural or formal)", "biste", "vi *biste* radili", "vi *biste* radile"],
        ["oni, one (they)", "bi", "oni *bi* radili", "one *bi* radile"],
      ],
    },
    {
      k: "tip",
      title: "In speech you will hear bi everywhere",
      text: "In casual conversation many speakers use {bi} for every person. In writing, keep {bih}, {bismo} and {biste}.",
    },
    { k: "h", text: "Word order" },
    {
      k: "p",
      text: "{Bih, bi, bismo, biste} are short words and take the second place, exactly like {sam} in the past tense: {Ja bih došao}, {Došao bih}, {Rado bih došao} (I would gladly come). The negative is {ne bih, ne bi, ne bismo…}, written as two words: {Ne bih rekao} (I would not say so).",
    },
    { k: "h", text: "Asking politely" },
    {
      k: "p",
      text: "This is where you will use the conditional most. {Htio bih} (a man) or {Htjela bih} (a woman) is the standard way to order or ask for something, and {Da li biste mogli…?} is a very polite **could you…?**",
    },
    {
      k: "examples",
      items: [
        { bs: "*Htio bih* kafu, molim.", en: "I would like a coffee, please.", note: "a man speaking" },
        { bs: "*Htjela bih* sto za dvoje.", en: "I would like a table for two.", note: "a woman speaking" },
        { bs: "Da li *biste mogli* ponoviti?", en: "Could you repeat that?" },
        { bs: "Šta *biste željeli*?", en: "What would you like?" },
        { bs: "*Bi li* mi *pomogao*?", en: "Would you help me?" },
      ],
    },
    { k: "h", text: "Wishes" },
    {
      k: "examples",
      items: [
        { bs: "*Volio bih* putovati.", en: "I would love to travel." },
        { bs: "*Voljela bih* živjeti u Mostaru.", en: "I would love to live in Mostar." },
        { bs: "Rado *bismo došli*.", en: "We would gladly come." },
      ],
    },
    { k: "h", text: "If-sentences" },
    {
      k: "p",
      text: "For a real possibility, use {ako} with an ordinary tense and no conditional. For something imagined or unlikely, use {kad} with the conditional in both halves. For something that did not happen, use {da} with the past tense, and the conditional in the result.",
    },
    {
      k: "table",
      head: ["Kind", "If-clause", "Result"],
      bsCols: [1, 2],
      rows: [
        ["Real", "*Ako* imaš vremena,", "dođi."],
        ["Real, future", "*Ako* budeš imao vremena,", "javi se."],
        ["Imagined", "*Kad bih* imao novca,", "kupio *bih* auto."],
        ["Did not happen", "*Da sam* znao,", "došao *bih*."],
      ],
    },
    {
      k: "tip",
      title: "Budem, budeš, bude",
      text: "{Ako budeš imao vremena} uses a second future tense: {budem, budeš, bude, budemo, budete, budu} plus the participle. It appears only after words like {ako} and {kad}, for a condition in the future. The simple present ({Ako imaš vremena}) is always a safe alternative.",
    },
  ],
  exercises: [
    {
      t: "choice", q: "Choose the short verb that goes with mi.", bs: "Mi ___ željeli sto za dvoje.",
      options: ["bih", "bi", "bismo", "biste"], a: 2,
      why: "The we-form is bismo.",
    },
    {
      t: "choice", q: "Which sentence means “If I had known, I would have come”?",
      options: ["Da sam znao, došao bih.", "Ako znam, doći ću.", "Kad znam, došao sam.", "Da znam, dolazim."], a: 0,
      why: "Something that did not happen: da + past tense, then the conditional.",
    },
    {
      t: "fill", s: "Da li ___ mi mogli pomoći?", hint: "short verb for vi", a: ["biste"], en: "Could you help me? (formal)",
      why: "The vi-form is biste.",
    },
    {
      t: "fill", s: "Ja bih ___ kafu, molim.", hint: "htjeti, a man speaking", a: ["htio"], en: "I would like a coffee, please.",
      why: "The masculine participle of htjeti is htio.",
    },
    {
      t: "fill", s: "Mi bismo rado ___.", hint: "doći", a: ["došli", "došle"], en: "We would gladly come.",
      why: "The plural participle of doći is došli (women only: došle).",
    },
    {
      t: "fill", s: "Kad bih ___ vremena, učio bih svaki dan.", hint: "imati", a: ["imao"], en: "If I had time, I would study every day.",
      why: "The speaker is a man (učio), so the participle is imao.",
    },
    {
      t: "build", en: "I would like a coffee.", a: "Htio bih jednu kafu", extra: ["bismo", "htjeti"],
      why: "Participle first, then bih: Htio bih.",
    },
    {
      t: "build", en: "We would love to travel.", a: "Voljeli bismo putovati", extra: ["bih", "putujemo"],
      why: "bismo goes with the plural participle voljeli.",
    },
    {
      t: "build", en: "She would not say that.", a: "[Ona to ne bi rekla|Ona ne bi to rekla|To ne bi rekla|Ne bi to rekla]", extra: ["bih", "rekao"],
      why: "Negative: ne bi; the participle agrees with ona: rekla.",
    },
    {
      t: "build", en: "Could you repeat that, please?", a: "Da li biste mogli ponoviti", extra: ["bih", "ponovite"],
      why: "Da li + biste + plural participle mogli + infinitive.",
    },
    {
      t: "translate", to: "bs", q: "I would like tea.",
      a: [
        "[Htio|Htjela|Želio|Željela|Volio|Voljela] bih čaj",
        "Ja bih [htio|htjela|želio|željela|volio|voljela] čaj",
        "Ja bih čaj",
      ],
      why: "Htio bih (a man) or Htjela bih (a woman) + accusative.",
    },
    {
      t: "translate", to: "bs", q: "Would you come?",
      a: [
        "Da li bi [došao|došla]", "Bi li [došao|došla]", "Da li bi ti [došao|došla]",
        "Da li biste [došli|došle]", "Biste li [došli|došle]",
      ],
      why: "Bi li… or Da li bi… plus the participle.",
    },
    {
      t: "translate", to: "bs", q: "I would not do that.",
      a: [
        "(Ja) to ne bih [uradio|uradila|radio|radila|učinio|učinila]",
        "(Ja) ne bih to [uradio|uradila|radio|radila|učinio|učinila]",
        "To ne bih [uradio|uradila|radio|radila|učinio|učinila]",
      ],
      why: "Negative conditional: ne bih + participle.",
    },
    {
      t: "translate", to: "en", q: "Volio bih živjeti u Sarajevu.",
      a: ["I would [love|like] to live in Sarajevo"],
    },
    {
      t: "translate", to: "en", q: "Šta biste željeli?",
      a: ["What would you [like|want]", "What would you like to have"],
    },
    {
      t: "match", q: "Match each form to its meaning.",
      pairs: [["ja bih", "I would"], ["ti bi", "you would"], ["mi bismo", "we would"], ["vi biste", "you all would"], ["ne bih", "I would not"]],
    },
  ],
};
