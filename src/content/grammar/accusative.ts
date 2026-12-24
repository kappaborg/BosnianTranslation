import type { GrammarTopic } from "@/lib/types";

export const accusative: GrammarTopic = {
  id: "accusative",
  title: "Accusative: the object",
  bsTitle: "Akuzativ",
  level: "A1",
  group: "Nouns & cases",
  summary: "Say what you see, have, eat and drink, and where you are going.",
  blocks: [
    {
      k: "p",
      text: "The accusative marks the **direct object**: the thing or person the action lands on. English shows the object by putting it after the verb. Bosnian shows it with an ending, so {kafa} becomes {kafu} the moment you drink it.",
    },
    {
      k: "examples",
      items: [
        { bs: "Pijem *kafu*.", en: "I am drinking coffee." },
        { bs: "Amra čita *knjigu*.", en: "Amra is reading a book." },
        { bs: "Gledamo *film*.", en: "We are watching a film." },
        { bs: "Vidim *brata*.", en: "I see my brother." },
      ],
    },
    { k: "h", text: "Singular endings" },
    {
      k: "table",
      head: ["Noun type", "Nominative", "Accusative", "What happens"],
      bsCols: [1, 2],
      rows: [
        ["Feminine in -a", "knjiga, kafa, sestra", "knjig*u*, kaf*u*, sestr*u*", "-a becomes -u"],
        ["Masculine, a thing", "film, grad, hljeb", "film, grad, hljeb", "No change"],
        ["Masculine, a person or animal", "brat, student, pas", "brat*a*, student*a*, ps*a*", "Add -a"],
        ["Neuter", "pismo, more, mlijeko", "pismo, more, mlijeko", "No change"],
        ["Feminine in a consonant", "noć, ljubav", "noć, ljubav", "No change"],
      ],
    },
    {
      k: "tip",
      title: "Alive or not?",
      text: "Masculine nouns split in two. Things stay as they are: {Vidim film}. People and animals add {-a}: {Vidim brata}, {Imam psa}. Feminine and neuter nouns do not care about this difference.",
    },
    { k: "decl", noun: "student" },
    { k: "h", text: "Plural" },
    {
      k: "table",
      head: ["Gender", "Nominative plural", "Accusative plural", "What happens"],
      bsCols: [1, 2],
      rows: [
        ["Masculine", "filmovi, studenti", "filmov*e*, student*e*", "-i becomes -e, for things and people alike"],
        ["Feminine", "knjige, sestre", "knjige, sestre", "No change"],
        ["Neuter", "pisma, sela", "pisma, sela", "No change"],
      ],
    },
    { k: "h", text: "Going somewhere: u and na" },
    {
      k: "p",
      text: "After {u} (to, into) and {na} (to, onto) the accusative names a **destination**. Use it with verbs of movement such as {ići} and {putovati}. Saying where you already are needs a different case, the locative.",
    },
    {
      k: "examples",
      items: [
        { bs: "Idem u *školu*.", en: "I am going to school." },
        { bs: "Idemo na *posao*.", en: "We are going to work." },
        { bs: "Putujemo u *Mostar*.", en: "We are travelling to Mostar." },
        { bs: "Djeca idu na *more*.", en: "The children are going to the seaside." },
      ],
    },
    { k: "h", text: "Adjectives and possessives follow the noun" },
    {
      k: "table",
      head: ["Nominative", "Accusative", "Meaning"],
      bsCols: [0, 1],
      rows: [
        ["moja sestra", "moj*u* sestr*u*", "my sister"],
        ["dobra knjiga", "dobr*u* knjig*u*", "a good book"],
        ["dobar film", "dobar film", "a good film"],
        ["moj brat", "mog brat*a*", "my brother"],
        ["dobar prijatelj", "dobr*og* prijatelj*a*", "a good friend"],
        ["novo pismo", "novo pismo", "a new letter"],
      ],
    },
    { k: "h", text: "Time expressions" },
    {
      k: "p",
      text: "How often, how long and on which day are said in the accusative: {svaki dan} (every day), {svaku noć} (every night), {cijelu sedmicu} (the whole week), {u petak} (on Friday), {u subotu} (on Saturday).",
    },
    {
      k: "examples",
      items: [
        { bs: "*Svaki dan* pijem kafu.", en: "I drink coffee every day." },
        { bs: "U *subotu* idemo u Sarajevo.", en: "On Saturday we are going to Sarajevo." },
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "Choose the object form.", bs: "Pijem ___.",
      options: ["kafa", "kafu", "kafe", "kafi"], a: 1,
      why: "Feminine nouns in -a take -u as objects: kafu.",
    },
    {
      t: "choice", q: "Brat is a person. Which form is right?", bs: "Vidim ___.",
      options: ["brat", "brata", "bratu", "bratom"], a: 1,
      why: "Masculine people and animals add -a in the accusative.",
    },
    {
      t: "choice", q: "Film is a thing. Which form is right?", bs: "Gledamo ___.",
      options: ["film", "filma", "filmu", "filmom"], a: 0,
      why: "Masculine things do not change in the accusative.",
    },
    {
      t: "fill", s: "Imam ___.", hint: "sestra", a: ["sestru"], en: "I have a sister.",
      why: "-a becomes -u: sestru.",
    },
    {
      t: "fill", s: "Amra voli ___.", hint: "pas", a: ["psa"], en: "Amra loves the dog.",
      why: "An animal takes -a, and the a of pas drops out: psa.",
    },
    {
      t: "fill", s: "Idemo u ___.", hint: "škola", a: ["školu"], en: "We are going to school.",
      why: "A destination after u is in the accusative.",
    },
    {
      t: "fill", s: "Pišem ___.", hint: "pismo", a: ["pismo"], en: "I am writing a letter.",
      why: "Neuter nouns look the same in the nominative and accusative.",
    },
    {
      t: "fill", s: "Volim ___.", hint: "film, plural", a: ["filmove"], en: "I like films.",
      why: "Masculine plural: filmovi → filmove.",
    },
    {
      t: "build", en: "We have a good friend.", a: "(Mi) imamo dobrog prijatelja", extra: ["dobar", "prijatelj"],
      why: "A person as object: both words change, dobrog prijatelja.",
    },
    {
      t: "build", en: "I am going to work.", a: "(Ja) idem na posao", extra: ["poslu", "u"],
      why: "You go na posao, and posao is a thing, so it does not change.",
    },
    {
      t: "build", en: "Lejla is buying bread and milk.", a: "Lejla kupuje [hljeb i mlijeko|mlijeko i hljeb]", extra: ["kupujem", "hljebu"],
      why: "A masculine thing and a neuter noun: neither changes.",
    },
    {
      t: "translate", to: "bs", q: "I have a brother.", a: ["(Ja) imam brata"],
      why: "brat is a person: brata.",
    },
    {
      t: "translate", to: "bs", q: "She is drinking water.", a: ["(Ona) pije vodu"],
      why: "voda → vodu.",
    },
    {
      t: "translate", to: "bs", q: "I am going to Sarajevo.", a: ["(Ja) [idem|putujem] u Sarajevo"],
      why: "Destination: u + accusative. Neuter Sarajevo does not change.",
    },
    {
      t: "translate", to: "en", q: "Svaki dan pijem kafu.",
      a: ["I [drink|have] coffee every day", "Every day I [drink|have] coffee"],
    },
    {
      t: "match", q: "Match each object form to its meaning.",
      pairs: [["kafu", "coffee"], ["brata", "brother"], ["pismo", "letter"], ["školu", "school"], ["filmove", "films"]],
    },
  ],
};
