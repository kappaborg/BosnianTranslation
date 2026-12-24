import type { GrammarTopic } from "@/lib/types";

export const presentTense: GrammarTopic = {
  id: "present-tense",
  title: "Present tense",
  bsTitle: "Prezent",
  level: "A1",
  group: "Verbs & tenses",
  summary: "Say what you do and what is happening now, with any regular verb.",
  blocks: [
    {
      k: "p",
      text: "Bosnian has one present tense. {Radim} covers both **I work** and **I am working**; context tells them apart. The ending of the verb shows who is acting, so the pronoun is usually left out: {Radim u školi} already says who is working.",
    },
    { k: "h", text: "The six endings" },
    {
      k: "p",
      text: "Every regular verb takes the same person endings. What changes from verb to verb is the vowel in front of them: **a**, **i** or **e**.",
    },
    {
      k: "table",
      head: ["Person", "-am verbs", "-im verbs", "-em verbs"],
      bsCols: [1, 2, 3],
      rows: [
        ["ja (I)", "čit*am*", "rad*im*", "piš*em*"],
        ["ti (you)", "čit*aš*", "rad*iš*", "piš*eš*"],
        ["on, ona, ono (he, she, it)", "čit*a*", "rad*i*", "piš*e*"],
        ["mi (we)", "čit*amo*", "rad*imo*", "piš*emo*"],
        ["vi (you, plural or formal)", "čit*ate*", "rad*ite*", "piš*ete*"],
        ["oni, one, ona (they)", "čit*aju*", "rad*e*", "piš*u*"],
      ],
    },
    {
      k: "tip",
      title: "Watch the they-form",
      text: "The first five forms follow one pattern. The last one does not: **-am** verbs take {-aju}, **-im** verbs take {-e}, **-em** verbs take {-u}. {Oni čitaju, oni rade, oni pišu.}",
    },
    { k: "h", text: "Which group is my verb in?" },
    {
      k: "p",
      text: "The infinitive does not always tell you. {Čitati} gives {čitam}, but {pisati} gives {pišem}. Learn each new verb as a pair: the infinitive and the **I**-form. Once you know the I-form, drop the {-m} and you have the stem for every other person.",
    },
    {
      k: "table",
      caption: "Common verbs by group",
      head: ["Group", "Infinitive", "I-form", "Meaning"],
      bsCols: [1, 2],
      rows: [
        ["-am", "čitati, gledati, slušati, imati, znati", "čitam, gledam, slušam, imam, znam", "read, watch, listen, have, know"],
        ["-im", "raditi, govoriti, učiti, voljeti, živjeti", "radim, govorim, učim, volim, živim", "work, speak, learn, love, live"],
        ["-em", "pisati, piti, jesti, ići, putovati", "pišem, pijem, jedem, idem, putujem", "write, drink, eat, go, travel"],
      ],
    },
    {
      k: "tip",
      title: "Verbs in -ovati",
      text: "Verbs ending in {-ovati} or {-ivati} swap that ending for {-uje-}: {putovati → putujem}, {kupovati → kupujem}, {stanovati → stanujem}.",
    },
    { k: "h", text: "Three full examples" },
    { k: "conj", verb: "čitati", tense: "present" },
    { k: "conj", verb: "govoriti", tense: "present" },
    { k: "conj", verb: "piti", tense: "present" },
    { k: "h", text: "In sentences" },
    {
      k: "examples",
      items: [
        { bs: "*Učim* bosanski.", en: "I am learning Bosnian." },
        { bs: "Šta *radiš*?", en: "What are you doing?" },
        { bs: "Amra *pije* kafu.", en: "Amra is drinking coffee." },
        { bs: "*Živimo* u Sarajevu.", en: "We live in Sarajevo." },
        { bs: "Da li *govorite* engleski?", en: "Do you speak English?", note: "vi: formal or plural" },
        { bs: "Djeca *idu* u školu.", en: "The children go to school." },
      ],
    },
    { k: "h", text: "Four verbs to learn by heart" },
    {
      k: "p",
      text: "{Biti} (to be), {htjeti} (to want) and {moći} (can) do not follow the pattern, and {ići} (to go) has a stem you would not guess from its infinitive.",
    },
    {
      k: "table",
      head: ["", "biti", "htjeti", "moći", "ići"],
      bsCols: [1, 2, 3, 4],
      rows: [
        ["ja", "sam", "hoću", "mogu", "idem"],
        ["ti", "si", "hoćeš", "možeš", "ideš"],
        ["on, ona, ono", "je", "hoće", "može", "ide"],
        ["mi", "smo", "hoćemo", "možemo", "idemo"],
        ["vi", "ste", "hoćete", "možete", "idete"],
        ["oni, one, ona", "su", "hoće", "mogu", "idu"],
      ],
    },
    { k: "h", text: "Saying no" },
    {
      k: "p",
      text: "Put {ne} in front of the verb: {Ne radim danas} (I am not working today). Three verbs fuse with it: {nisam} (I am not), {nemam} (I do not have), {neću} (I do not want).",
    },
  ],
  exercises: [
    {
      t: "choice", q: "Choose the form that goes with ja.", bs: "Ja ___ knjigu.",
      options: ["čitam", "čitaš", "čita", "čitaju"], a: 0,
      why: "The I-form of a regular verb ends in -m: čitam.",
    },
    {
      t: "choice", q: "Choose the form that goes with oni.", bs: "Oni ___ u banci.",
      options: ["radi", "radimo", "rade", "radu"], a: 2,
      why: "-im verbs take -e in the they-form: oni rade.",
    },
    {
      t: "fill", s: "Ti ___ kafu.", hint: "piti", a: ["piješ"], en: "You are drinking coffee.",
      why: "piti → pijem, so the stem is pije-: ti piješ.",
    },
    {
      t: "fill", s: "Mi ___ bosanski.", hint: "učiti", a: ["učimo"], en: "We are learning Bosnian.",
      why: "učiti → učim; the we-form adds -mo: učimo.",
    },
    {
      t: "fill", s: "Lejla i Emir ___ u Mostar.", hint: "putovati", a: ["putuju"], en: "Lejla and Emir are travelling to Mostar.",
      why: "-ovati verbs switch to -uje-, and -em verbs take -u for they: putuju.",
    },
    {
      t: "fill", s: "Da li vi ___ engleski?", hint: "govoriti", a: ["govorite"], en: "Do you speak English?",
      why: "The vi-form ends in -te: govorite.",
    },
    {
      t: "choice", q: "Which sentence means “She writes a letter”?",
      options: ["Ona piše pismo.", "Ona pisa pismo.", "Ona pišem pismo.", "Ona pišu pismo."], a: 0,
      why: "pisati → pišem. He/she/it uses the bare stem: piše.",
    },
    {
      t: "build", en: "I live in Sarajevo.", a: "(Ja) živim u Sarajevu", extra: ["živi", "Sarajevo"],
      why: "živjeti → živim. After u for a location the city takes -u: u Sarajevu.",
    },
    {
      t: "build", en: "We are watching a film.", a: "(Mi) gledamo film", extra: ["gledaju", "gledam"],
    },
    {
      t: "build", en: "The children are eating bread.", a: "Djeca jedu hljeb", extra: ["jede", "jedemo"],
      why: "jesti → jedem; the they-form is jedu.",
    },
    {
      t: "translate", to: "bs", q: "I am reading a book.", a: ["(Ja) čitam knjigu"],
      why: "The object takes the accusative: knjiga → knjigu.",
    },
    {
      t: "translate", to: "bs", q: "What are you drinking?", a: ["Šta piješ", "Šta pijete", "Šta ti piješ", "Šta vi pijete"],
    },
    {
      t: "translate", to: "bs", q: "They do not work today.", a: ["(Oni) ne rade danas", "(One) ne rade danas", "Danas ne rade", "[Oni|One] danas ne rade"],
      why: "ne goes straight in front of the verb.",
    },
    {
      t: "translate", to: "en", q: "Idemo u školu.",
      a: ["[We are going|We're going|We go] to [|the ]school"],
    },
    {
      t: "translate", to: "en", q: "Ne razumijem.",
      a: ["I [do not|don't] understand"],
    },
    {
      t: "match", q: "Match each verb form to its subject.",
      pairs: [["pijem", "I drink"], ["pijemo", "we drink"], ["piju", "they drink"], ["piješ", "you drink"], ["pije", "she drinks"]],
    },
  ],
};
