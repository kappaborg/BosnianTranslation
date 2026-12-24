import type { GrammarTopic } from "@/lib/types";

export const instrumental: GrammarTopic = {
  id: "instrumental",
  title: "Instrumental: with and by",
  bsTitle: "Instrumental",
  level: "A2",
  group: "Nouns & cases",
  summary: "Say how you travel, what you do things with, and who you are with.",
  blocks: [
    {
      k: "p",
      text: "The instrumental answers {čime?} (with what, by what means?) and {s kim?} (with whom?). It has two main jobs: the **tool or means**, with no preposition at all, and **company**, with the preposition {s}.",
    },
    { k: "h", text: "Endings" },
    {
      k: "table",
      head: ["Noun type", "Nominative", "Instrumental", "Ending"],
      bsCols: [1, 2],
      rows: [
        ["Masculine and neuter, hard consonant", "autobus, brat, pismo, mlijeko", "autobus*om*, brat*om*, pism*om*, mlijek*om*", "-om"],
        ["Masculine, soft consonant; neuter in -e", "prijatelj, učitelj, nož, more", "prijatelj*em*, učitelj*em*, nož*em*, mor*em*", "-em"],
        ["Feminine in -a", "sestra, olovka, kafa", "sestr*om*, olovk*om*, kaf*om*", "-om"],
        ["Feminine in a consonant", "noć, ljubav", "noć*i*, ljubav*lju*", "-i or -ju"],
        ["Plural, masculine and neuter", "prijatelji, pisma", "prijatelj*ima*, pism*ima*", "-ima"],
        ["Plural, feminine", "sestre, olovke", "sestr*ama*, olovk*ama*", "-ama"],
      ],
    },
    {
      k: "tip",
      title: "Soft consonants",
      text: "The soft consonants are {lj, nj, j, č, ć, š, ž, đ}. After them, masculine and neuter nouns take {-em} instead of {-om}: {s prijateljem}, {nožem}. Neuter nouns in -e take {-em} too: {morem}.",
    },
    { k: "decl", noun: "učitelj" },
    { k: "h", text: "Means and tools: no preposition" },
    {
      k: "p",
      text: "The thing you use to do something stands in the bare instrumental. English needs **by** or **with**; Bosnian needs only the ending.",
    },
    {
      k: "examples",
      items: [
        { bs: "Putujem *autobusom*.", en: "I travel by bus." },
        { bs: "Idemo *vozom* u Mostar.", en: "We are going to Mostar by train." },
        { bs: "Pišem *olovkom*.", en: "I write with a pencil." },
        { bs: "Jedem supu *kašikom*.", en: "I eat soup with a spoon." },
        { bs: "Plaćam *karticom*.", en: "I am paying by card." },
      ],
    },
    {
      k: "tip",
      title: "No s for tools",
      text: "{Pišem olovkom} is right. Adding {s} would mean the pencil is keeping you company. Keep {s} for people and for things that come together.",
    },
    { k: "h", text: "Company: s or sa" },
    {
      k: "p",
      text: "Use {s} for the person you are with, and for things served or found together. It becomes {sa} before {s, š, z, ž} and before {mnom}, so that it can be pronounced: {sa sestrom}, {sa mnom}.",
    },
    {
      k: "examples",
      items: [
        { bs: "Idem u kino s *prijateljem*.", en: "I am going to the cinema with a friend." },
        { bs: "Živim sa *sestrom*.", en: "I live with my sister." },
        { bs: "Kafu s *mlijekom*, molim.", en: "Coffee with milk, please." },
        { bs: "Razgovaram s *profesorom*.", en: "I am talking with the professor." },
        { bs: "Hljeb sa *sirom*.", en: "Bread with cheese." },
      ],
    },
    { k: "h", text: "Pronouns" },
    {
      k: "table",
      head: ["Pronoun", "With …", "Meaning"],
      bsCols: [0, 1],
      rows: [
        ["ja", "sa *mnom*", "with me"],
        ["ti", "s *tobom*", "with you"],
        ["on, ono", "s *njim*", "with him, with it"],
        ["ona", "s *njom*", "with her"],
        ["mi", "s *nama*", "with us"],
        ["vi", "s *vama*", "with you (plural, formal)"],
        ["oni, one, ona", "s *njima*", "with them"],
      ],
    },
    { k: "h", text: "Position: pred, za, nad, pod, među" },
    {
      k: "table",
      head: ["Preposition", "Meaning", "Example"],
      bsCols: [0, 2],
      rows: [
        ["pred", "in front of", "Auto je pred *kućom*."],
        ["za", "behind; at (a table)", "Sjedimo za *stolom*."],
        ["nad", "above", "Lampa je nad *stolom*."],
        ["pod", "under", "Mačka je pod *stolom*."],
        ["među", "among, between", "Među *prijateljima* sam."],
      ],
    },
    { k: "h", text: "Time and habits" },
    {
      k: "p",
      text: "Days of the week in the instrumental mean a habit: {ponedjeljkom} (on Mondays), {petkom}, {subotom}, {nedjeljom}. So do {noću} (at night) and {danju} (by day). A few verbs also take the instrumental, above all {baviti se} (to do as an activity): {Bavim se sportom}.",
    },
    {
      k: "examples",
      items: [
        { bs: "*Subotom* idem na pijacu.", en: "On Saturdays I go to the market." },
        { bs: "*Noću* je hladno.", en: "It is cold at night." },
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "By bus: choose the form.", bs: "Putujem ___.",
      options: ["autobus", "autobusa", "autobusu", "autobusom"], a: 3,
      why: "The means of transport is in the instrumental, with no preposition.",
    },
    {
      t: "choice", q: "s or sa?", bs: "Idem u kino ___ sestrom.",
      options: ["s", "sa", "za", "u"], a: 1,
      why: "Before s, š, z, ž the preposition is sa: sa sestrom.",
    },
    {
      t: "match", q: "Match each phrase to its meaning.",
      pairs: [["sa mnom", "with me"], ["s tobom", "with you"], ["s njim", "with him"], ["s njom", "with her"], ["s nama", "with us"], ["s njima", "with them"]],
    },
    {
      t: "fill", s: "Kafu s ___, molim.", hint: "mlijeko", a: ["mlijekom"], en: "Coffee with milk, please.",
      why: "s + instrumental; neuter nouns in -o take -om.",
    },
    {
      t: "fill", s: "Idem na more s ___.", hint: "prijatelj", a: ["prijateljem"], en: "I am going to the seaside with a friend.",
      why: "After the soft consonant lj the ending is -em.",
    },
    {
      t: "fill", s: "Plaćam ___.", hint: "kartica", a: ["karticom"], en: "I am paying by card.",
      why: "Feminine nouns take -om: karticom.",
    },
    {
      t: "fill", s: "Auto je pred ___.", hint: "kuća", a: ["kućom"], en: "The car is in front of the house.",
      why: "pred takes the instrumental for a position.",
    },
    {
      t: "fill", s: "Ideš li sa ___?", hint: "ja", a: ["mnom"], en: "Are you coming with me?",
      why: "The instrumental of ja is mnom, always with sa.",
    },
    {
      t: "fill", s: "Razgovaram s ___.", hint: "prijatelj, plural", a: ["prijateljima"], en: "I am talking with friends.",
      why: "Instrumental plural: -ima.",
    },
    {
      t: "fill", s: "___ ne radim.", hint: "subota", a: ["Subotom"], en: "On Saturdays I do not work.",
      why: "A day in the instrumental means every such day: subotom.",
    },
    {
      t: "build", en: "I travel by train.", a: "(Ja) putujem vozom", extra: ["voz", "s"],
      why: "Means of transport: bare instrumental.",
    },
    {
      t: "build", en: "Emir is going to the cinema with a friend.", a: "Emir ide [u kino s prijateljem|s prijateljem u kino]", extra: ["prijatelja", "prijatelju"],
      why: "Company: s + instrumental.",
    },
    {
      t: "build", en: "We are sitting at the table.", a: "(Mi) sjedimo za stolom", extra: ["sto", "stola"],
      why: "za + instrumental: at the table.",
    },
    {
      t: "translate", to: "bs", q: "She writes with a pencil.", a: ["(Ona) piše olovkom"],
      why: "A tool: olovka → olovkom, no preposition.",
    },
    {
      t: "translate", to: "bs", q: "I am going with you.", a: ["(Ja) idem s [tobom|vama]"],
      why: "ti → s tobom, vi → s vama.",
    },
    {
      t: "translate", to: "en", q: "Živim s roditeljima.",
      a: ["[I live|I am living|I'm living] with [my|the] parents", "[I live|I am living|I'm living] with parents"],
    },
  ],
};
