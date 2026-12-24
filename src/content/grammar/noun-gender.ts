import type { GrammarTopic } from "@/lib/types";

export const nounGender: GrammarTopic = {
  id: "noun-gender",
  title: "Gender of nouns",
  bsTitle: "Rod imenica",
  level: "A1",
  group: "Nouns & cases",
  summary: "Tell whether a noun is masculine, feminine or neuter, and make the words around it agree.",
  blocks: [
    {
      k: "p",
      text: "Every Bosnian noun is masculine, feminine or neuter. You can usually tell which from the last letter of the dictionary form.",
    },
    {
      k: "table",
      head: ["Ends in", "Gender", "Examples", "Meaning"],
      bsCols: [2],
      rows: [
        ["a consonant", "masculine", "grad, prozor, student, brat", "city, window, student, brother"],
        ["-a", "feminine", "žen*a*, kuć*a*, knjig*a*, škol*a*", "woman, house, book, school"],
        ["-o or -e", "neuter", "sel*o*, pism*o*, mor*e*, dijet*e*", "village, letter, sea, child"],
      ],
    },
    {
      k: "p",
      text: "For things, gender is only grammar: nothing about a book makes {knjiga} feminine except its ending. For people, gender follows the person: {brat} and {otac} are masculine, {sestra} and {majka} are feminine.",
    },
    { k: "h", text: "Why gender matters" },
    {
      k: "p",
      text: "Words that belong to a noun change to match it. That includes words for this and that, the number one, adjectives, possessives and the past tense of verbs.",
    },
    {
      k: "table",
      head: ["", "Masculine", "Feminine", "Neuter"],
      bsCols: [1, 2, 3],
      rows: [
        ["this", "*ovaj* grad", "*ova* kuća", "*ovo* selo"],
        ["that", "*taj* grad", "*ta* kuća", "*to* selo"],
        ["one, a", "*jedan* grad", "*jedna* kuća", "*jedno* selo"],
        ["my", "*moj* grad", "*moja* kuća", "*moje* selo"],
        ["good", "*dobar* grad", "*dobra* kuća", "*dobro* selo"],
      ],
    },
    {
      k: "examples",
      items: [
        { bs: "*Ovaj* grad je lijep.", en: "This city is beautiful." },
        { bs: "*Ova* kuća je lijep*a*.", en: "This house is beautiful." },
        { bs: "*Ovo* selo je lijep*o*.", en: "This village is beautiful." },
        { bs: "Brat je radi*o*. Sestra je radi*la*.", en: "The brother worked. The sister worked.", note: "the past tense agrees too" },
      ],
    },
    {
      k: "tip",
      title: "Pointing at something",
      text: "To say **this is…** use {ovo je} whatever the gender: {Ovo je grad}, {Ovo je kuća}. The agreeing forms {ovaj} and {ova} stand directly in front of a noun: {ovaj grad}, {ova kuća}.",
    },
    { k: "h", text: "Exceptions worth knowing" },
    {
      k: "table",
      head: ["Pattern", "Examples", "Meaning", "Agreement"],
      bsCols: [1, 3],
      rows: [
        ["Masculine in -a (men)", "tata, kolega, sudija", "dad, colleague, judge", "*moj* tata, *dobar* kolega"],
        ["Feminine ending in a consonant", "noć, ljubav, stvar, riječ, jesen", "night, love, thing, word, autumn", "*ova* noć, *velika* ljubav"],
        ["Masculine in -o", "auto, radio, posao, sto", "car, radio, job, table", "*moj* auto, *dobar* posao"],
      ],
    },
    {
      k: "p",
      text: "Abstract nouns in {-ost} are always feminine: {mladost} (youth), {radost} (joy), {starost} (old age).",
    },
    {
      k: "tip",
      title: "Learn it with ovaj, ova, ovo",
      text: "When an ending is misleading, learn the noun together with its word for this: {ova noć}, {ovaj auto}, {ovaj tata}. The little word reminds you of the gender.",
    },
    { k: "h", text: "He and she versions" },
    {
      k: "p",
      text: "Many words for people come in pairs. The feminine form usually adds {-ica} or {-ka}.",
    },
    {
      k: "table",
      head: ["Masculine", "Feminine", "Meaning"],
      bsCols: [0, 1],
      rows: [
        ["student", "student*ica*", "student"],
        ["učitelj", "učitelj*ica*", "teacher"],
        ["prijatelj", "prijatelj*ica*", "friend"],
        ["doktor", "doktor*ica*", "doctor"],
        ["Bosanac", "Bosan*ka*", "Bosnian"],
        ["Englez", "Englesk*inja*", "English person"],
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "What gender is {kuća}?", optLang: "en",
      options: ["masculine", "feminine", "neuter"], a: 1,
      why: "Nouns ending in -a are feminine.",
    },
    {
      t: "choice", q: "What gender is {selo}?", optLang: "en",
      options: ["masculine", "feminine", "neuter"], a: 2,
      why: "Nouns ending in -o or -e are neuter.",
    },
    {
      t: "choice", q: "Which noun is feminine even though it ends in a consonant?",
      options: ["grad", "dan", "noć", "film"], a: 2,
      why: "{noć} belongs to a small group of feminine nouns ending in a consonant: {ova noć}.",
    },
    {
      t: "choice", q: "Which noun is masculine even though it ends in -a?",
      options: ["mama", "kafa", "knjiga", "tata"], a: 3,
      why: "{tata} names a man, so it is masculine: {moj tata}.",
    },
    {
      t: "choice", q: "Choose the word for this that agrees with {knjiga}.", bs: "___ knjiga je dobra.",
      options: ["Ovaj", "Ova", "Ovo"], a: 1,
      why: "{knjiga} is feminine: {ova knjiga}.",
    },
    {
      t: "fill", s: "___ grad je lijep.", hint: "ovaj / ova / ovo", a: ["Ovaj"], en: "This city is beautiful.",
      why: "{grad} ends in a consonant, so it is masculine: {ovaj grad}.",
    },
    {
      t: "fill", s: "___ more je toplo.", hint: "ovaj / ova / ovo", a: ["Ovo"], en: "This sea is warm.",
      why: "{more} ends in -e, so it is neuter: {ovo more}.",
    },
    {
      t: "fill", s: "___ noć je duga.", hint: "ovaj / ova / ovo", a: ["Ova"], en: "This night is long.",
      why: "{noć} is feminine in spite of its ending: {ova noć}.",
    },
    {
      t: "fill", s: "Ovo je ___ pismo.", hint: "jedan / jedna / jedno", a: ["jedno"], en: "This is one letter.",
      why: "{pismo} is neuter: {jedno pismo}.",
    },
    {
      t: "build", en: "This house is big.", a: "[Ova kuća je velika|Ova je kuća velika]", extra: ["Ovaj", "veliko"],
      why: "{kuća} is feminine, so both {ova} and {velika} end in -a.",
    },
    {
      t: "build", en: "This village is small.", a: "[Ovo selo je malo|Ovo je selo malo]", extra: ["Ova", "mala"],
      why: "{selo} is neuter: {ovo}, {malo}.",
    },
    {
      t: "build", en: "My car is new.", a: "[Moj auto je nov|Moj je auto nov]", extra: ["Moje", "novo"],
      why: "{auto} ends in -o but is masculine: {moj auto}.",
    },
    {
      t: "translate", to: "bs", q: "This city is big.",
      a: ["Ovaj grad je [velik|veliki]", "Ovaj je grad [velik|veliki]"],
    },
    {
      t: "translate", to: "bs", q: "This book is good.",
      a: ["Ova knjiga je dobra", "Ova je knjiga dobra"],
    },
    {
      t: "translate", to: "en", q: "Ova žena je moja sestra.",
      a: ["This woman is my sister"],
    },
    {
      t: "match", q: "Match each word to the person it names.",
      pairs: [["učitelj", "male teacher"], ["učiteljica", "female teacher"], ["prijatelj", "male friend"], ["prijateljica", "female friend"], ["studentica", "female student"]],
    },
  ],
};
