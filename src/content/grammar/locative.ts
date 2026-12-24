import type { GrammarTopic } from "@/lib/types";

export const locative: GrammarTopic = {
  id: "locative",
  title: "Locative: where and about what",
  bsTitle: "Lokativ",
  level: "A1",
  group: "Nouns & cases",
  summary: "Say where you live, work and are, and what you are talking about.",
  blocks: [
    {
      k: "p",
      text: "The locative answers {gdje?} (where?) and {o čemu?} (about what?). It never stands alone: there is always a preposition in front of it, most often {u} (in), {na} (on, at) or {o} (about).",
    },
    {
      k: "examples",
      items: [
        { bs: "Živim u *Sarajevu*.", en: "I live in Sarajevo." },
        { bs: "Amra je u *školi*.", en: "Amra is at school." },
        { bs: "Otac je na *poslu*.", en: "Father is at work." },
        { bs: "Govorimo o *filmu*.", en: "We are talking about the film." },
      ],
    },
    { k: "h", text: "Endings" },
    {
      k: "table",
      head: ["Noun type", "Nominative", "Locative", "Ending"],
      bsCols: [1, 2],
      rows: [
        ["Masculine and neuter", "grad, Mostar, selo, more", "u grad*u*, u Mostar*u*, na sel*u*, na mor*u*", "-u"],
        ["Feminine in -a", "škola, kuća, Bosna", "u škol*i*, u kuć*i*, u Bosn*i*", "-i"],
        ["Feminine in -ka, -ga", "banka, rijeka, knjiga, Amerika", "u ban*ci*, na rije*ci*, u knji*zi*, u Ameri*ci*", "-i, with k → c, g → z"],
        ["Plural, masculine and neuter", "gradovi, sela", "u gradov*ima*, u sel*ima*", "-ima"],
        ["Plural, feminine", "škole, kuće", "u škol*ama*, u kuć*ama*", "-ama"],
      ],
    },
    { k: "decl", noun: "škola" },
    { k: "h", text: "u or na?" },
    {
      k: "p",
      text: "{U} means inside something: a building, a city, a country. {Na} means on a surface, and it is also used for open places, events and activities. A number of everyday nouns simply go with {na} and have to be learnt that way.",
    },
    {
      k: "table",
      head: ["u: inside", "na: on a surface, at an activity or open place"],
      bsCols: [0, 1],
      rows: [
        ["u školi", "na stolu"],
        ["u kući", "na poslu"],
        ["u gradu", "na fakultetu"],
        ["u Sarajevu", "na moru"],
        ["u Bosni", "na pijaci"],
        ["u restoranu", "na koncertu"],
        ["u parku", "na selu"],
      ],
    },
    {
      k: "tip",
      title: "Nouns that take na",
      text: "{Posao} (work), {fakultet} (university), {more} (sea), {pijaca} (market), {selo} (the countryside), {koncert}, {stanica} (station) and {aerodrom} (airport) all take {na}: {na poslu}, {na stanici}, {na aerodromu}.",
    },
    { k: "h", text: "Where you are, or where you are going?" },
    {
      k: "p",
      text: "This is the contrast to get right. {U} and {na} take the **locative** when you say where something is, and the **accusative** when you say where it is going. The preposition stays the same; only the ending tells the two apart.",
    },
    {
      k: "table",
      head: ["Where? Locative", "Where to? Accusative"],
      bsCols: [0, 1],
      rows: [
        ["Živim u *Sarajevu*.", "Idem u *Sarajevo*."],
        ["Ja sam u *školi*.", "Idem u *školu*."],
        ["Radim na *pijaci*.", "Idem na *pijacu*."],
        ["Ljeti smo na *moru*.", "Putujemo na *more*."],
      ],
    },
    { k: "h", text: "Cities and countries" },
    {
      k: "p",
      text: "Place names decline like any other noun: {Mostar → u Mostaru}, {Bosna → u Bosni}, {Amerika → u Americi}. Country names in {-ska} and {-čka} are really adjectives and take {-oj}: {Turska → u Turskoj}, {Njemačka → u Njemačkoj}, {Engleska → u Engleskoj}.",
    },
    {
      k: "examples",
      items: [
        { bs: "Živimo u *Bosni i Hercegovini*.", en: "We live in Bosnia and Herzegovina." },
        { bs: "Stari most je u *Mostaru*.", en: "The Old Bridge is in Mostar." },
        { bs: "Moj brat radi u *Njemačkoj*.", en: "My brother works in Germany." },
        { bs: "Lejla studira u *Turskoj*.", en: "Lejla studies in Turkey." },
        { bs: "Imam prijatelje u *Americi*.", en: "I have friends in America." },
      ],
    },
    { k: "h", text: "o: talking about" },
    {
      k: "examples",
      items: [
        { bs: "Šta misliš o *knjizi*?", en: "What do you think about the book?" },
        { bs: "Oni govore o *poslu*.", en: "They are talking about work." },
        { bs: "Šetamo po *gradu*.", en: "We are walking around the city.", note: "po: around, all over" },
      ],
    },
    {
      k: "tip",
      title: "Same form as the dative",
      text: "The locative and the dative share their endings in every noun. What marks the locative is the preposition in front of it.",
    },
  ],
  exercises: [
    {
      t: "choice", q: "Choose the form for a location.", bs: "Živim u ___.",
      options: ["Sarajevo", "Sarajevu", "Sarajeva", "Sarajevom"], a: 1,
      why: "Where you live: u + locative. Neuter nouns take -u.",
    },
    {
      t: "choice", q: "Choose the form for a location.", bs: "Amra je u ___.",
      options: ["škola", "školu", "školi", "škole"], a: 2,
      why: "Feminine -a becomes -i in the locative: u školi.",
    },
    {
      t: "choice", q: "Which sentence says where someone is, not where they are going?",
      options: ["Idem u školu.", "Ja sam u školi.", "Putujem u Mostar.", "Idemo na more."], a: 1,
      why: "Location takes the locative (u školi); the other three name a destination in the accusative.",
    },
    {
      t: "choice", q: "Which preposition goes with posao?", bs: "Otac je ___ poslu.",
      options: ["u", "na", "o", "po"], a: 1,
      why: "posao is one of the nouns that take na: na poslu.",
    },
    {
      t: "fill", s: "Stari most je u ___.", hint: "Mostar", a: ["Mostaru"], en: "The Old Bridge is in Mostar.",
      why: "Masculine nouns take -u: u Mostaru.",
    },
    {
      t: "match", q: "Match each place phrase to its meaning.",
      pairs: [["u školi", "at school"], ["na poslu", "at work"], ["na moru", "at the seaside"], ["u gradu", "in the city"], ["na pijaci", "at the market"]],
    },
    {
      t: "fill", s: "Radim u ___.", hint: "banka", a: ["banci"], en: "I work in a bank.",
      why: "k becomes c before -i: banka → u banci.",
    },
    {
      t: "fill", s: "Moj brat živi u ___.", hint: "Njemačka", a: ["Njemačkoj"], en: "My brother lives in Germany.",
      why: "Countries in -ska and -čka decline like adjectives: u Njemačkoj.",
    },
    {
      t: "fill", s: "Ljeti smo na ___.", hint: "more", a: ["moru"], en: "In summer we are at the seaside.",
      why: "Neuter nouns take -u: na moru.",
    },
    {
      t: "fill", s: "Govorimo o ___.", hint: "film", a: ["filmu"], en: "We are talking about the film.",
      why: "o always takes the locative.",
    },
    {
      t: "build", en: "Amra works at the market.", a: "Amra radi na pijaci", extra: ["pijacu", "u"],
      why: "pijaca takes na, and a location is in the locative: na pijaci.",
    },
    {
      t: "build", en: "The children are at school.", a: "Djeca su u školi", extra: ["školu", "na"],
      why: "Location: u + locative.",
    },
    {
      t: "build", en: "My sister studies in Turkey.", a: "Moja sestra studira u Turskoj", extra: ["Turska", "Tursku"],
      why: "Turska declines like an adjective: u Turskoj.",
    },
    {
      t: "translate", to: "bs", q: "I am at work.", a: ["Ja sam na poslu", "Na poslu sam"],
      why: "na poslu: posao takes na, and loses its a before the ending.",
    },
    {
      t: "translate", to: "bs", q: "We live in Bosnia.", a: ["(Mi) živimo u Bosni"],
      why: "Bosna → u Bosni.",
    },
    {
      t: "translate", to: "en", q: "Emir živi u Americi.",
      a: ["Emir [lives|is living] in [America|the USA|the US|the United States]"],
    },
  ],
};
