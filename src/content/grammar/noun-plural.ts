import type { GrammarTopic } from "@/lib/types";

export const nounPlural: GrammarTopic = {
  id: "noun-plural",
  title: "Plural of nouns",
  bsTitle: "Množina imenica",
  level: "A1",
  group: "Nouns & cases",
  summary: "Turn one into many: cities, books, villages and the handful of irregular plurals.",
  blocks: [
    {
      k: "p",
      text: "The plural ending depends on the gender of the noun. Start from the dictionary form and swap or add the ending.",
    },
    {
      k: "table",
      head: ["Gender", "Singular", "Plural", "Ending"],
      bsCols: [1, 2],
      rows: [
        ["masculine", "prozor, student", "prozor*i*, student*i*", "add -i"],
        ["masculine, one syllable", "grad, film", "grad*ovi*, film*ovi*", "add -ovi"],
        ["masculine, one syllable, soft ending", "muž, ključ", "muž*evi*, ključ*evi*", "add -evi"],
        ["feminine in -a", "žena, kuća", "žen*e*, kuć*e*", "-a becomes -e"],
        ["feminine in a consonant", "noć, stvar", "noć*i*, stvar*i*", "add -i"],
        ["neuter", "selo, more", "sel*a*, mor*a*", "-o or -e becomes -a"],
      ],
    },
    { k: "h", text: "Masculine: -i, -ovi or -evi" },
    {
      k: "p",
      text: "Most masculine nouns add {-i}. Short, one-syllable nouns usually take the longer {-ovi}: {grad → gradovi}, {most → mostovi}. After a soft consonant (j, lj, nj, č, ć, dž, đ, š, ž) that becomes {-evi}: {muž → muževi}, {broj → brojevi}, {nož → noževi}.",
    },
    {
      k: "p",
      text: "A few common one-syllable nouns take plain {-i} anyway: {dan → dani}, {zub → zubi}, {gost → gosti}, {prst → prsti}, {konj → konji}.",
    },
    { k: "decl", noun: "grad" },
    { k: "h", text: "Sound changes before -i" },
    {
      k: "p",
      text: "Before the plural {-i}, three consonants soften: **k → c**, **g → z**, **h → s**. This only happens before plain {-i}, not before {-ovi}: {vuk → vukovi}.",
    },
    {
      k: "table",
      head: ["Change", "Singular", "Plural", "Meaning"],
      bsCols: [1, 2],
      rows: [
        ["k → c", "učenik, jezik, putnik", "učeni*c*i, jezi*c*i, putni*c*i", "pupils, languages, passengers"],
        ["g → z", "razlog, bubreg", "razlo*z*i, bubre*z*i", "reasons, kidneys"],
        ["h → s", "orah, uspjeh", "ora*s*i, uspje*s*i", "walnuts, successes"],
      ],
    },
    {
      k: "tip",
      title: "The fleeting a",
      text: "Many masculine nouns have an {a} in the last syllable that drops out when an ending is added: {pas → psi}, {momak → momci}, {Bosanac → Bosanci}, {stranac → stranci}.",
    },
    { k: "h", text: "Feminine: -a becomes -e" },
    {
      k: "p",
      text: "Feminine nouns in {-a} change it to {-e}, with no sound changes: {žena → žene}, {knjiga → knjige}, {sestra → sestre}. Feminine nouns that end in a consonant add {-i}: {noć → noći}, {riječ → riječi}.",
    },
    { k: "decl", noun: "knjiga" },
    { k: "h", text: "Neuter: the ending becomes -a" },
    {
      k: "p",
      text: "Neuter nouns swap {-o} or {-e} for {-a}: {selo → sela}, {pismo → pisma}, {more → mora}. A few grow an extra syllable first: {ime → imena} (names), {vrijeme → vremena} (times).",
    },
    { k: "h", text: "Irregular plurals" },
    {
      k: "table",
      head: ["Singular", "Plural", "Meaning"],
      bsCols: [0, 1],
      rows: [
        ["čovjek", "*ljudi*", "person → people"],
        ["brat", "*braća*", "brother → brothers"],
        ["dijete", "*djeca*", "child → children"],
        ["oko", "*oči*", "eye → eyes"],
        ["uho", "*uši*", "ear → ears"],
        ["otac", "*očevi*", "father → fathers"],
      ],
    },
    {
      k: "tip",
      title: "Braća and djeca",
      text: "{Braća} and {djeca} look like feminine singular nouns, and the words in front of them agree that way: {moja braća}, {moja djeca}. The verb is still plural: {Djeca su u školi}.",
    },
    { k: "h", text: "Everything agrees" },
    {
      k: "p",
      text: "Words that go with the noun become plural as well: {ovi gradovi}, {ove knjige}, {ova sela}. The verb takes its they-form.",
    },
    {
      k: "examples",
      items: [
        { bs: "*Studenti* uče bosanski.", en: "The students are learning Bosnian." },
        { bs: "*Gradovi* su veliki.", en: "The cities are big." },
        { bs: "Ove *knjige* su nove.", en: "These books are new." },
        { bs: "*Sela* su mala.", en: "The villages are small." },
        { bs: "*Ljudi* čekaju autobus.", en: "People are waiting for the bus." },
        { bs: "*Djeca* spavaju.", en: "The children are sleeping." },
      ],
    },
    {
      k: "tip",
      title: "Always plural",
      text: "Some nouns exist only in the plural, even for one object: {vrata} (door), {novine} (newspaper), {pantalone} (trousers), {naočale} (glasses).",
    },
  ],
  exercises: [
    {
      t: "choice", q: "What is the plural of {grad}?",
      options: ["gradi", "gradovi", "grada", "gradevi"], a: 1,
      why: "One-syllable masculine nouns usually take -ovi.",
    },
    {
      t: "choice", q: "What is the plural of {selo}?",
      options: ["seli", "sele", "sela", "selovi"], a: 2,
      why: "Neuter nouns end in -a in the plural.",
    },
    {
      t: "choice", q: "What is the plural of {brat}?",
      options: ["brati", "bratovi", "brate", "braća"], a: 3,
      why: "{brat} has the irregular plural {braća}.",
    },
    {
      t: "choice", q: "What is the plural of {ključ} (key)?",
      options: ["ključevi", "ključovi", "ključa", "ključe"], a: 0,
      why: "After a soft consonant such as č the long plural is -evi.",
    },
    {
      t: "fill", s: "Ovo su moji ___.", hint: "prijatelj", a: ["prijatelji"], en: "These are my friends.",
      why: "Masculine nouns of more than one syllable add -i.",
    },
    {
      t: "fill", s: "U razredu su dobri ___.", hint: "učenik", a: ["učenici"], en: "There are good pupils in the class.",
      why: "k → c before the plural -i: učenik → učenici.",
    },
    {
      t: "fill", s: "Ovi ___ su veliki.", hint: "pas", a: ["psi"], en: "These dogs are big.",
      why: "The a in {pas} drops out when an ending is added: psi.",
    },
    {
      t: "fill", s: "Moja ___ su u školi.", hint: "dijete", a: ["djeca"], en: "My children are at school.",
      why: "{dijete} has the irregular plural {djeca}.",
    },
    {
      t: "fill", s: "___ čekaju autobus.", hint: "čovjek", a: ["Ljudi"], en: "People are waiting for the bus.",
      why: "The plural of {čovjek} is a different word: {ljudi}.",
    },
    {
      t: "build", en: "The cities are big.", a: "Gradovi su veliki", extra: ["Grad", "velike"],
      why: "grad → gradovi, and the adjective takes the masculine plural -i.",
    },
    {
      t: "build", en: "These houses are new.", a: "[Ove kuće su nove|Ove su kuće nove]", extra: ["Ovi", "novi"],
      why: "Feminine plural: ove kuće, nove.",
    },
    {
      t: "build", en: "My brothers are students.", a: "[Moja braća su studenti|Moja su braća studenti]", extra: ["Moji", "brati"],
      why: "{braća} takes {moja}, but the verb is plural: su.",
    },
    {
      t: "translate", to: "bs", q: "The students are learning Bosnian.",
      a: ["[Studenti|Studentice] uče bosanski (jezik)"],
    },
    {
      t: "translate", to: "bs", q: "These are my sisters.",
      a: ["Ovo su moje sestre"],
      why: "sestra → sestre, and {moja} becomes {moje}.",
    },
    {
      t: "translate", to: "en", q: "Ljudi su dobri.",
      a: ["People are good"],
    },
    {
      t: "match", q: "Match each plural to its meaning.",
      pairs: [["ljudi", "people"], ["djeca", "children"], ["braća", "brothers"], ["oči", "eyes"], ["uši", "ears"], ["psi", "dogs"]],
    },
  ],
};
