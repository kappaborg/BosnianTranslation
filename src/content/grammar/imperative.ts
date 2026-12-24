import type { GrammarTopic } from "@/lib/types";

export const imperative: GrammarTopic = {
  id: "imperative",
  title: "Imperative: telling and asking",
  bsTitle: "Imperativ",
  level: "B1",
  group: "Verbs & tenses",
  summary: "Give instructions, make requests and suggestions, and tell someone what not to do.",
  blocks: [
    {
      k: "p",
      text: "The imperative has three forms: one for {ti} (a friend, a child), one for {vi} (several people, or one person formally) and one for {mi} (**let us**). There is no pronoun: {Čitaj!} already means **you, read!**",
    },
    { k: "h", text: "Start from the they-form" },
    {
      k: "p",
      text: "Take the present tense they-form. If it ends in {-aju}, cut it to {-aj}. Otherwise drop the ending and add {-i}. Then add {-te} for {vi} and {-mo} for {mi}.",
    },
    {
      k: "table",
      head: ["They-form", "ti", "vi", "mi"],
      bsCols: [0, 1, 2, 3],
      rows: [
        ["čit*aju*", "čit*aj*", "čit*ajte*", "čit*ajmo*"],
        ["gled*aju*", "gled*aj*", "gled*ajte*", "gled*ajmo*"],
        ["rad*e*", "rad*i*", "rad*ite*", "rad*imo*"],
        ["govor*e*", "govor*i*", "govor*ite*", "govor*imo*"],
        ["piš*u*", "piš*i*", "piš*ite*", "piš*imo*"],
        ["id*u*", "id*i*", "id*ite*", "id*imo*"],
      ],
    },
    {
      k: "tip",
      title: "Stems ending in j",
      text: "If the stem already ends in {j}, nothing is added for {ti}: {piju → pij, pijte}; {stoje → stoj, stojte}; {kupuju → kupuj, kupujte}.",
    },
    { k: "h", text: "Forms worth learning by heart" },
    {
      k: "table",
      head: ["Infinitive", "ti", "vi", "Meaning"],
      bsCols: [0, 1, 2],
      rows: [
        ["biti", "budi", "budite", "be"],
        ["reći", "reci", "recite", "say, tell"],
        ["pomoći", "pomozi", "pomozite", "help"],
        ["doći", "dođi", "dođite", "come"],
        ["dati", "daj", "dajte", "give"],
        ["uzeti", "uzmi", "uzmite", "take"],
        ["jesti", "jedi", "jedite", "eat"],
      ],
    },
    { k: "h", text: "Telling someone not to" },
    {
      k: "p",
      text: "There are two ways. Put {ne} in front of the imperative: {Ne čekaj!} Or use {nemoj} (ti), {nemojte} (vi) or {nemojmo} (mi) followed by the infinitive: {Nemoj čekati}. The second is softer and far more common in conversation.",
    },
    {
      k: "examples",
      items: [
        { bs: "*Nemoj kasniti*!", en: "Do not be late!" },
        { bs: "*Nemojte čekati*.", en: "Do not wait.", note: "vi" },
        { bs: "*Ne brini*.", en: "Do not worry." },
        { bs: "*Nemoj se ljutiti*.", en: "Do not be angry.", note: "se follows nemoj" },
      ],
    },
    { k: "h", text: "Making it polite" },
    {
      k: "p",
      text: "A bare imperative is normal among friends. With strangers use the {vi} form and add {molim vas} (please); to a friend, {molim te}. {Izvoli} and {izvolite} are fixed polite forms you will hear constantly: **here you are**, **go ahead**, **come in**, or from a waiter, **what can I get you?**",
    },
    {
      k: "examples",
      items: [
        { bs: "*Uđite*, molim vas.", en: "Come in, please." },
        { bs: "*Sjedite*, molim vas.", en: "Sit down, please." },
        { bs: "*Daj* mi vode, molim te.", en: "Give me some water, please." },
        { bs: "*Recite* mi, gdje je stanica?", en: "Tell me, where is the station?" },
        { bs: "*Izvolite*.", en: "Here you are." },
      ],
    },
    { k: "h", text: "Let us" },
    {
      k: "p",
      text: "For suggestions, the everyday words are {hajde} and {hajdemo} (also {hajmo}): {Hajdemo!} (Let us go!), {Hajdemo u kino} (Let us go to the cinema), {Hajde da pjevamo} (Let us sing). The present tense does the same job: {Idemo!}",
    },
    {
      k: "tip",
      title: "One act or a general rule",
      text: "For a single, concrete request use the perfective verb: {Napiši svoje ime} (Write your name). For general or repeated instructions use the imperfective one: {Piši čitko} (Write legibly).",
    },
  ],
  exercises: [
    {
      t: "choice", q: "You are talking to several children. Choose the form.", bs: "Djeco, ___ polako!",
      options: ["govori", "govorite", "govorimo", "govore"], a: 1,
      why: "More than one person takes the vi-form: govorite.",
    },
    {
      t: "choice", q: "Tell a group: “Do not wait!”",
      options: ["Nemojte čekati!", "Nemoj čekati!", "Nemojte čekajte!", "Ne čekati!"], a: 0,
      why: "nemojte (vi) is followed by the infinitive.",
    },
    {
      t: "fill", s: "___ mi, molim te.", hint: "pomoći, ti", a: ["Pomozi"], en: "Help me, please.",
      why: "pomoći has the irregular imperative pomozi.",
    },
    {
      t: "fill", s: "___ vodu!", hint: "piti, ti", a: ["Pij"], en: "Drink water!",
      why: "piju: the stem already ends in j, so nothing is added.",
    },
    {
      t: "fill", s: "Nemoj ___!", hint: "kasniti", a: ["kasniti"], en: "Do not be late!",
      why: "After nemoj the verb stays in the infinitive.",
    },
    {
      t: "fill", s: "___ dobar!", hint: "biti, ti", a: ["Budi"], en: "Be good!",
      why: "The imperative of biti is budi, budite.",
    },
    {
      t: "build", en: "Come here, please.", a: "[Dođi ovamo molim te|Molim te dođi ovamo]", extra: ["dođeš", "doći"],
      why: "doći → dođi. Ovamo means “to here”.",
    },
    {
      t: "build", en: "Do not be afraid.", a: "Nemoj se bojati", extra: ["bojiš", "nemam"],
      why: "nemoj + se + infinitive.",
    },
    {
      t: "build", en: "Let us go to the cinema.", a: "Hajdemo u kino", extra: ["idi", "kinu"],
      why: "hajdemo = let us go; direction takes u + accusative.",
    },
    {
      t: "build", en: "Write your name here.", a: "[Napišite svoje ime ovdje|Ovdje napišite svoje ime|Napišite ovdje svoje ime]", extra: ["napisati", "svoj"],
      why: "napišu → napiši, napišite; ime is neuter, so svoje.",
    },
    {
      t: "translate", to: "bs", q: "Read this book.",
      a: ["[Čitaj|Čitajte|Pročitaj|Pročitajte] ovu knjigu"],
      why: "čitaju → čitaj. The object is accusative: ovu knjigu.",
    },
    {
      t: "translate", to: "bs", q: "Do not work today.",
      a: [
        "[Nemoj|Nemojte] raditi danas", "[Nemoj|Nemojte] danas raditi", "Danas [nemoj|nemojte] raditi",
        "Ne [radi|radite] danas", "Danas ne [radi|radite]",
      ],
      why: "nemoj + infinitive, or ne + imperative.",
    },
    {
      t: "translate", to: "bs", q: "Give me the book, please.",
      a: [
        "Daj mi knjigu molim (te)", "Dajte mi knjigu molim (vas)",
        "Molim te daj mi knjigu", "Molim vas dajte mi knjigu",
      ],
      why: "dati → daj, dajte. The short pronoun mi follows the verb.",
    },
    {
      t: "translate", to: "en", q: "Uzmi još!",
      a: ["[Take|Have] [more|some more]"],
    },
    {
      t: "translate", to: "en", q: "Nemojte zaboraviti.",
      a: ["Do not forget"],
    },
    {
      t: "match", q: "Match each command to its meaning.",
      pairs: [["dođi", "come"], ["idi", "go"], ["daj", "give"], ["uzmi", "take"], ["reci", "say"], ["budi", "be"]],
    },
  ],
};
