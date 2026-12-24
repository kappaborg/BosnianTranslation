import type { GrammarTopic } from "@/lib/types";

export const prepositions: GrammarTopic = {
  id: "prepositions",
  title: "Prepositions and their cases",
  bsTitle: "Prijedlozi",
  level: "A2",
  group: "Building sentences",
  summary: "Pick the right case after every common preposition, and tell going somewhere from being there.",
  blocks: [
    {
      k: "p",
      text: "A preposition decides the case of the noun that follows it. Learn each preposition together with its case, the way you learn a noun together with its gender: not just {iz}, but **iz + genitive**.",
    },
    { k: "h", text: "The master table" },
    {
      k: "table",
      head: ["Preposition", "Case", "Meaning", "Example"],
      bsCols: [0, 3],
      rows: [
        ["iz", "genitive", "from, out of", "Ja sam iz *Bosne*."],
        ["od", "genitive", "from (a person), since", "Pismo je od *brata*."],
        ["do", "genitive", "to, until, up to", "Radim do *petka*."],
        ["bez", "genitive", "without", "Čaj bez *šećera*."],
        ["kod", "genitive", "at someone's place", "Večeras sam kod *sestre*."],
        ["blizu, pored, ispred, iza", "genitive", "near, beside, in front of, behind", "Hotel je blizu *stanice*."],
        ["prije, poslije", "genitive", "before, after", "Poslije *ručka* spavam."],
        ["prema", "dative", "towards", "Idemo prema *centru*."],
        ["za", "accusative", "for", "Ovo je za *tebe*."],
        ["kroz", "accusative", "through", "Šetamo kroz *park*."],
        ["u, na", "accusative", "to, into, onto (movement)", "Idem u *školu*."],
        ["u, na", "locative", "in, on, at (location)", "Ja sam u *školi*."],
        ["o", "locative", "about", "Film je o *ljubavi*."],
        ["po", "locative", "around, all over", "Šetamo po *gradu*."],
        ["s, sa", "instrumental", "with", "Čaj s *limunom*."],
        ["pred, za, nad, pod, među", "instrumental", "in front of, behind, above, under, among (position)", "Sjedimo za *stolom*."],
      ],
    },
    { k: "h", text: "u and na: movement or location?" },
    {
      k: "p",
      text: "{U} and {na} take two cases. Ask yourself which question the sentence answers. {Kuda?} (where to?) needs the **accusative**. {Gdje?} (where?) needs the **locative**.",
    },
    {
      k: "table",
      head: ["Kuda? Accusative", "Gdje? Locative"],
      bsCols: [0, 1],
      rows: [
        ["Idem u *grad*.", "Ja sam u *gradu*."],
        ["Idemo na *koncert*.", "Na *koncertu* smo."],
        ["Stavljam knjigu na *sto*.", "Knjiga je na *stolu*."],
        ["Putujemo u *Tursku*.", "Živimo u *Turskoj*."],
      ],
    },
    { k: "decl", noun: "grad" },
    {
      k: "tip",
      title: "pred, za, nad, pod",
      text: "These four follow the same logic. A position takes the instrumental: {Mačka je pod stolom}. Movement into that position takes the accusative: {Mačka ide pod sto}. In everyday talk you will mostly need the instrumental.",
    },
    { k: "h", text: "Coming back: iz or s?" },
    {
      k: "p",
      text: "To say **from** a place, look at how you say **in** it. If the place takes {u}, you come back {iz} it. If it takes {na}, you come back {s} or {sa} it. Both are followed by the genitive.",
    },
    {
      k: "table",
      head: ["Being there", "Coming from there"],
      bsCols: [0, 1],
      rows: [
        ["u *školi*", "iz *škole*"],
        ["u *Sarajevu*", "iz *Sarajeva*"],
        ["na *poslu*", "s *posla*"],
        ["na *moru*", "s *mora*"],
        ["na *stolu*", "sa *stola*"],
      ],
    },
    {
      k: "tip",
      title: "One word, two meanings",
      text: "{S} with the instrumental means **with**: {s prijateljem}. {S} with the genitive means **from, off**: {s posla}. The ending tells you which.",
    },
    { k: "h", text: "kod: at someone's place" },
    {
      k: "p",
      text: "{Kod} plus a person in the genitive means at that person's home, office or shop. Bosnian uses it for going there as well as for being there.",
    },
    {
      k: "examples",
      items: [
        { bs: "Večeras sam kod *sestre*.", en: "Tonight I am at my sister's." },
        { bs: "Idem kod *doktora*.", en: "I am going to the doctor's." },
        { bs: "Ručamo kod *mene*.", en: "We are having lunch at my place." },
      ],
    },
    { k: "h", text: "iz or od?" },
    {
      k: "p",
      text: "{Iz} means out of a place: {Ja sam iz Mostara}. {Od} means from a person, or from a starting point in a range: {Poklon je od Emira}, {od ponedjeljka do petka}.",
    },
    { k: "h", text: "Short and useful" },
    {
      k: "examples",
      items: [
        { bs: "Ovo je za *tebe*.", en: "This is for you." },
        { bs: "Kafa bez *šećera*, molim.", en: "Coffee without sugar, please." },
        { bs: "Radimo od *ponedjeljka* do *petka*.", en: "We work from Monday to Friday." },
        { bs: "Vraćam se s *posla*.", en: "I am coming back from work." },
        { bs: "Šta znaš o *Bosni*?", en: "What do you know about Bosnia?" },
      ],
    },
    {
      k: "tip",
      title: "Pronouns after prepositions",
      text: "After a preposition, pronouns take their full form, never the short one: {za mene}, {kod tebe}, {bez njega}, {o njoj}, {s nama}.",
    },
  ],
  exercises: [
    {
      t: "choice", q: "Choose the preposition.", bs: "Ja sam ___ Bosne.",
      options: ["iz", "u", "na", "o"], a: 0,
      why: "Bosne is genitive, and where you are from is iz.",
    },
    {
      t: "match", q: "Match each preposition to its meaning.",
      pairs: [["iz", "out of"], ["kod", "at someone's place"], ["bez", "without"], ["prema", "towards"], ["o", "about"], ["za", "for"]],
    },
    {
      t: "choice", q: "Movement: which form of škola?", bs: "Idem u ___.",
      options: ["škola", "školu", "školi", "škole"], a: 1,
      why: "Where to? u + accusative.",
    },
    {
      t: "choice", q: "Location: which form of škola?", bs: "Ja sam u ___.",
      options: ["škola", "školu", "školi", "škole"], a: 2,
      why: "Where? u + locative.",
    },
    {
      t: "choice", q: "From work. Remember that you are na poslu.", bs: "Vraćam se ___ posla.",
      options: ["iz", "s", "o", "u"], a: 1,
      why: "A place that takes na is left with s: na poslu → s posla.",
    },
    {
      t: "fill", s: "Ovo je za ___.", hint: "ti", a: ["tebe"], en: "This is for you.",
      why: "za takes the accusative, and a pronoun after a preposition is in its full form: tebe.",
    },
    {
      t: "fill", s: "Večeras sam kod ___.", hint: "sestra", a: ["sestre"], en: "Tonight I am at my sister's.",
      why: "kod takes the genitive: sestre.",
    },
    {
      t: "fill", s: "Šetamo po ___.", hint: "grad", a: ["gradu"], en: "We are walking around the city.",
      why: "po takes the locative: gradu.",
    },
    {
      t: "fill", s: "Poklon je od ___.", hint: "brat", a: ["brata"], en: "The present is from my brother.",
      why: "od takes the genitive: brata.",
    },
    {
      t: "fill", s: "Čaj ___ limunom, molim.", hint: "with", a: ["s", "sa"], en: "Tea with lemon, please.",
      why: "limunom is instrumental: s (with).",
    },
    {
      t: "build", en: "I am going to the doctor's.", a: "(Ja) idem kod doktora", extra: ["doktor", "doktorom"],
      why: "kod + genitive: at or to a person's place.",
    },
    {
      t: "build", en: "The book is on the table.", a: "[Knjiga je na stolu|Na stolu je knjiga]", extra: ["sto", "stola"],
      why: "Location: na + locative.",
    },
    {
      t: "build", en: "We work from Monday to Friday.", a: "(Mi) radimo od ponedjeljka do petka", extra: ["ponedjeljak", "petak"],
      why: "od and do both take the genitive.",
    },
    {
      t: "translate", to: "bs", q: "Tea without sugar, please.",
      a: ["Čaj bez šećera, molim (vas)", "Molim (vas) čaj bez šećera"],
      why: "bez + genitive.",
    },
    {
      t: "translate", to: "bs", q: "I am at my sister's place.",
      a: ["Ja sam kod sestre", "Kod sestre sam", "Ja sam kod [svoje|moje] sestre", "Kod [svoje|moje] sestre sam"],
      why: "kod + genitive: kod sestre.",
    },
    {
      t: "translate", to: "en", q: "Film je o ljubavi.",
      a: ["The [film|movie] is about love"],
    },
  ],
};
