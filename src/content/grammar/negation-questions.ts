import type { GrammarTopic } from "@/lib/types";

export const negationQuestions: GrammarTopic = {
  id: "negation-questions",
  title: "Negation and questions",
  bsTitle: "Negacija i pitanja",
  level: "A1",
  group: "Building sentences",
  summary: "Say what you do not do, and ask who, what, where, when and why.",
  blocks: [
    { k: "h", text: "Saying no" },
    {
      k: "p",
      text: "To make a verb negative, put {ne} directly in front of it as a separate word: {Ne radim} (I do not work), {Ne znam} (I do not know), {Ne govorim njemački} (I do not speak German). There is no helper like the English do.",
    },
    {
      k: "p",
      text: "Three very common verbs fuse with {ne} into a single word.",
    },
    {
      k: "table",
      head: ["Person", "biti: am not", "imati: do not have", "htjeti: do not want"],
      bsCols: [1, 2, 3],
      rows: [
        ["ja", "nisam", "nemam", "neću"],
        ["ti", "nisi", "nemaš", "nećeš"],
        ["on, ona, ono", "nije", "nema", "neće"],
        ["mi", "nismo", "nemamo", "nećemo"],
        ["vi", "niste", "nemate", "nećete"],
        ["oni, one, ona", "nisu", "nemaju", "neće"],
      ],
    },
    {
      k: "tip",
      title: "Ne means no, too",
      text: "The word for no is also {ne}, and yes is {da}. So {Ne, ne znam} is simply **No, I do not know**.",
    },
    { k: "h", text: "Double negation" },
    {
      k: "p",
      text: "Negative words such as {niko} (nobody), {ništa} (nothing), {nikad} (never) and {nigdje} (nowhere) always come with a negated verb. Two negatives do not cancel out as they do in English.",
    },
    {
      k: "examples",
      items: [
        { bs: "*Ne* znam *ništa*.", en: "I do not know anything.", note: "word for word: I not know nothing" },
        { bs: "*Niko ne* radi danas.", en: "Nobody is working today." },
        { bs: "*Nikad ne* pijem kafu.", en: "I never drink coffee." },
        { bs: "*Nigdje ne* idem.", en: "I am not going anywhere." },
        { bs: "*Nemam ništa*.", en: "I have nothing." },
      ],
    },
    { k: "h", text: "Yes or no questions" },
    {
      k: "p",
      text: "There are two standard ways to turn a statement into a question. Put {Da li} in front of it: {Da li govoriš bosanski?} Or start with the verb and add {li}: {Govoriš li bosanski?} Both mean **Do you speak Bosnian?**",
    },
    {
      k: "table",
      head: ["Statement", "Da li…?", "Verb + li?"],
      bsCols: [0, 1, 2],
      rows: [
        ["Radiš danas.", "*Da li* radiš danas?", "Radiš *li* danas?"],
        ["Imate kafu.", "*Da li* imate kafu?", "Imate *li* kafu?"],
        ["Umoran si.", "*Da li* si umoran?", "Jesi *li* umoran?"],
        ["Ona je kod kuće.", "*Da li* je ona kod kuće?", "Je *li* ona kod kuće?"],
        ["Hoćeš čaj.", "*Da li* hoćeš čaj?", "Hoćeš *li* čaj?"],
      ],
    },
    {
      k: "tip",
      title: "In everyday speech",
      text: "People often just raise their voice at the end: {Govoriš bosanski?} You will also hear the casual {Je l'} at the start: {Je l' radiš danas?} Understand it, but use {Da li} or {li} when you write.",
    },
    { k: "h", text: "Short answers" },
    {
      k: "p",
      text: "You can answer {da} or {ne}, but it is more natural to repeat the verb: {Govoriš li engleski? — Govorim.} or {Ne govorim.} With {biti} use the long form: {Jesi li gladan? — Jesam.} or {Nisam.} With {imati}: {Imaš li auto? — Imam.} or {Nemam.}",
    },
    { k: "h", text: "Question words" },
    {
      k: "table",
      head: ["Bosnian", "English", "Example", "Meaning"],
      bsCols: [0, 2],
      rows: [
        ["ko", "who", "*Ko* je to?", "Who is that?"],
        ["šta", "what", "*Šta* radiš?", "What are you doing?"],
        ["gdje", "where", "*Gdje* živiš?", "Where do you live?"],
        ["kada, kad", "when", "*Kada* dolaziš?", "When are you coming?"],
        ["kako", "how", "*Kako* si?", "How are you?"],
        ["zašto", "why", "*Zašto* učiš bosanski?", "Why are you learning Bosnian?"],
        ["koliko", "how much, how many", "*Koliko* košta kafa?", "How much does a coffee cost?"],
        ["koji, koja, koje", "which", "*Koji* autobus ide u centar?", "Which bus goes to the centre?"],
        ["čiji, čija, čije", "whose", "*Čija* je ovo knjiga?", "Whose book is this?"],
      ],
    },
    {
      k: "tip",
      title: "Word order",
      text: "The question word comes first and the verb follows it. Short words such as {si}, {je} and {se} go straight after the question word: {Gdje si?}, {Šta je to?}, {Kako se zoveš?} To ask where someone is from, use {odakle}: {Odakle si?}",
    },
  ],
  exercises: [
    {
      t: "choice", q: "Make it negative: “I do not drink coffee.”", bs: "Ja ___ kafu.",
      options: ["ne pijem", "nepijem", "nije pijem", "pijem ne"], a: 0,
      why: "{ne} stands in front of the verb as a separate word.",
    },
    {
      t: "choice", q: "What is the negative of {imam}?",
      options: ["ne imam", "nisam", "nemam", "neimam"], a: 2,
      why: "{imati} fuses with ne: nemam, nemaš, nema…",
    },
    {
      t: "fill", s: "Oni ___ auto.", hint: "imati, negative", a: ["nemaju"], en: "They do not have a car.",
      why: "The they-form of {nemam} is {nemaju}.",
    },
    {
      t: "fill", s: "Ne znam ___.", hint: "nothing", a: ["ništa"], en: "I do not know anything.",
      why: "English anything after a negative is {ništa}, and the verb stays negative.",
    },
    {
      t: "fill", s: "___ ne radi danas.", hint: "nobody", a: ["Niko"], en: "Nobody is working today.",
      why: "{niko} needs a negated verb: niko ne radi.",
    },
    {
      t: "choice", q: "Which sentence is correct?",
      options: ["Nikad pijem čaj.", "Nikad ne pijem čaj.", "Ne nikad pijem čaj."], a: 1,
      why: "Negative words like {nikad} keep {ne} in front of the verb.",
    },
    {
      t: "fill", s: "___ živiš?", hint: "where", a: ["Gdje"], en: "Where do you live?",
    },
    {
      t: "choice", q: "Give the short answer “Yes, I do.”", bs: "Govoriš li bosanski?",
      options: ["Govorim.", "Da li.", "Jesam.", "Govoriš."], a: 0,
      why: "A short answer repeats the verb in the I-form: Govorim.",
    },
    {
      t: "build", en: "Do you speak English?", a: "[Da li govoriš engleski|Govoriš li engleski]", extra: ["ne", "govorim"],
      why: "{Da li} + the statement makes a yes or no question.",
    },
    {
      t: "build", en: "I do not understand anything.", a: "[Ne razumijem ništa|Ništa ne razumijem]", extra: ["niko", "nema"],
      why: "{ništa} goes with a negated verb: ne razumijem ništa.",
    },
    {
      t: "build", en: "Why are you learning Bosnian?", a: "Zašto učiš bosanski", extra: ["Šta", "učim"],
      why: "Question word first, then the verb.",
    },
    {
      t: "translate", to: "bs", q: "I do not drink coffee.",
      a: ["(Ja) ne pijem [kafu|kahvu]"],
    },
    {
      t: "translate", to: "bs", q: "Where do you live?",
      a: ["Gdje [živiš|živite|stanuješ|stanujete]", "Gdje ti [živiš|stanuješ]", "Gdje vi [živite|stanujete]"],
    },
    {
      t: "translate", to: "en", q: "Niko ne zna.",
      a: ["[Nobody|No one|No-one] knows"],
      why: "Two negatives in Bosnian, one in English.",
    },
    {
      t: "translate", to: "en", q: "Zašto ne jedeš?",
      a: ["Why [are you not|aren't you] eating", "Why [do you not|don't you] eat"],
    },
    {
      t: "match", q: "Match the question words.",
      pairs: [["ko", "who"], ["šta", "what"], ["gdje", "where"], ["kada", "when"], ["zašto", "why"], ["kako", "how"]],
    },
  ],
};
