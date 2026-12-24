import type { GrammarTopic } from "@/lib/types";

export const alphabet: GrammarTopic = {
  id: "alphabet",
  title: "Alphabet and pronunciation",
  bsTitle: "Abeceda i izgovor",
  level: "A1",
  group: "Sounds & basics",
  summary: "Read any Bosnian word aloud, and spell what you hear.",
  blocks: [
    {
      k: "p",
      text: "Bosnian is written the way it is spoken. Each letter stands for one sound and each sound has one letter. There are no silent letters and no spelling surprises, so once you know the 30 letters you can read any word aloud.",
    },
    {
      k: "p",
      text: "Bosnia and Herzegovina uses two alphabets, Latin ({latinica}) and Cyrillic ({ćirilica}), and both are official. This course uses the Latin alphabet.",
    },
    { k: "h", text: "The 30 letters" },
    {
      k: "p",
      text: "In alphabetical order: {A B C Č Ć D Dž Đ E F G H I J K L Lj M N Nj O P R S Š T U V Z Ž}. There is no q, w, x or y. Most consonants sound the way an English speaker expects: b, d, f, k, l, m, n, p, t, v and z need no practice.",
    },
    { k: "h", text: "Five vowels" },
    {
      k: "p",
      text: "Vowels are short and clear. They never slide into another sound and they are never swallowed, even at the end of a word.",
    },
    {
      k: "table",
      head: ["Letter", "Sounds like", "Example", "Meaning"],
      bsCols: [0, 2],
      rows: [
        ["a", "a in father", "m*a*m*a*", "mum"],
        ["e", "e in bed", "s*e*lo", "village"],
        ["i", "ee in see", "v*i*no", "wine"],
        ["o", "o in more", "m*o*re", "sea"],
        ["u", "oo in moon", "*u*lica", "street"],
      ],
    },
    { k: "h", text: "Familiar letters, different sounds" },
    {
      k: "table",
      head: ["Letter", "Sounds like", "Example", "Meaning"],
      bsCols: [0, 2],
      rows: [
        ["c", "ts in cats", "*c*ipela", "shoe"],
        ["j", "y in yes", "*j*utro", "morning"],
        ["r", "a rolled r, as in Spanish or Italian", "*r*iba", "fish"],
        ["h", "a strong h, like ch in Scottish loch", "*h*vala", "thank you"],
        ["g", "always hard, g in go", "*g*rad", "city"],
        ["s", "always s in sun, never z", "*s*estra", "sister"],
      ],
    },
    { k: "h", text: "The special letters" },
    {
      k: "table",
      head: ["Letter", "Sounds like", "Example", "Meaning"],
      bsCols: [0, 2],
      rows: [
        ["č", "ch in chalk, hard", "*č*aj", "tea"],
        ["ć", "a softer ch, close to the t in British tune", "ku*ć*a", "house"],
        ["dž", "j in jungle, hard", "*dž*ep", "pocket"],
        ["đ", "a softer j, close to the d in British dew", "*đ*ak", "pupil"],
        ["š", "sh in shoe", "*š*kola", "school"],
        ["ž", "s in pleasure", "*ž*ena", "woman"],
        ["lj", "lli in million", "*lj*ubav", "love"],
        ["nj", "ny in canyon", "k*nj*iga", "book"],
      ],
    },
    {
      k: "tip",
      title: "č or ć, dž or đ?",
      text: "These are hard and soft pairs. For {č} and {dž} the tip of the tongue pulls back and the lips round. For {ć} and {đ} the tongue lies flat against the roof of the mouth, as if you were smiling. In everyday speech many Bosnians pronounce each pair almost the same, so do not worry if you cannot hear the difference yet. Spelling always keeps them apart, so learn the letter together with the word.",
    },
    {
      k: "tip",
      title: "Two characters, one letter",
      text: "{Dž}, {lj} and {nj} each count as a single letter with its own place in the dictionary. Only the first character is capitalised: {Ljubljana}, {Njemačka}, {Džemal}.",
    },
    { k: "h", text: "R can be a vowel" },
    {
      k: "p",
      text: "Some words seem to have no vowel at all: {prst} (finger), {trg} (square), {krv} (blood), {vrt} (garden), {brz} (fast). In these words the rolled {r} carries the syllable. Say a short, strong r where you would expect a vowel.",
    },
    { k: "h", text: "Stress" },
    {
      k: "p",
      text: "The stress never falls on the last syllable of a word. Most often it is on the first: {SA-ra-je-vo}, {HVA-la}, {KNJI-ga}. In longer words it can sit in the middle: {do-vi-ĐE-nja}. Unstressed vowels keep their full sound.",
    },
    { k: "h", text: "Read these aloud" },
    {
      k: "examples",
      items: [
        { bs: "Dobar dan, kako ste?", en: "Good day, how are you?" },
        { bs: "Hvala lijepo.", en: "Thank you very much." },
        { bs: "Zovem se Amra.", en: "My name is Amra." },
        { bs: "*Č*aj ili kafa?", en: "Tea or coffee?" },
        { bs: "Laku no*ć*.", en: "Good night." },
        { bs: "*Ž*ivim u Sarajevu.", en: "I live in Sarajevo." },
        { bs: "Moja ku*ć*a je mala.", en: "My house is small." },
      ],
    },
    {
      k: "tip",
      title: "The little marks matter",
      text: "In text messages people often type c for č or s for š, but the marks change the word: {koza} is a goat and {koža} is skin, {kuća} is a house and {kuca} means he is knocking. Type the proper letters from the start. The keys under each answer box in this course will help.",
    },
  ],
  exercises: [
    {
      t: "choice", q: "How many letters does the Bosnian alphabet have?", optLang: "en",
      options: ["26", "28", "30", "33"], a: 2,
      why: "30 letters, one for each sound. Dž, lj and nj each count as one letter.",
    },
    {
      t: "choice", q: "Which letter sounds like sh in shoe?",
      options: ["š", "ž", "č", "s"], a: 0,
      why: "{š} is sh, as in {škola}. Plain {s} is always s as in sun.",
    },
    {
      t: "choice", q: "How is the letter j pronounced?", optLang: "en",
      options: ["like y in yes", "like j in jam", "like h in hat", "it is silent"], a: 0,
      why: "{j} is always y: {ja}, {jutro}, {moj}.",
    },
    {
      t: "choice", q: "How is c pronounced in {cipela}?", optLang: "en",
      options: ["like k in cat", "like ts in cats", "like s in city", "like ch in chalk"], a: 1,
      why: "{c} is always ts. The ch sound is written {č} or {ć}.",
    },
    {
      t: "choice", q: "In which word does r do the job of a vowel?",
      options: ["riba", "grad", "trg", "more"], a: 2,
      why: "{trg} has no other vowel, so r carries the syllable.",
    },
    {
      t: "choice", q: "Which of these counts as one letter in Bosnian?",
      options: ["st", "nj", "pr", "ks"], a: 1,
      why: "{nj}, {lj} and {dž} are single letters written with two characters.",
    },
    {
      t: "choice", q: "Where does the stress never fall in a Bosnian word?", optLang: "en",
      options: ["on the last syllable", "on the first syllable", "on the second syllable"], a: 0,
      why: "Stress is most often on the first syllable and never on the last.",
    },
    {
      t: "fill", s: "Ovo je moja ___.", hint: "house", a: ["kuća"], en: "This is my house.",
      why: "{kuća} is spelled with ć.",
    },
    {
      t: "fill", s: "Ovo je ___.", hint: "woman", a: ["žena"], en: "This is a woman.",
      why: "{žena} starts with ž, the sound in pleasure.",
    },
    {
      t: "fill", s: "Imam ___ godina.", hint: "6", a: ["šest"], en: "I am six years old.",
      why: "{šest} starts with š, the sh sound.",
    },
    {
      t: "match", q: "Match each letter to its sound.",
      pairs: [["š", "sh in shoe"], ["č", "ch in chalk"], ["ž", "s in pleasure"], ["j", "y in yes"], ["c", "ts in cats"], ["nj", "ny in canyon"]],
    },
    {
      t: "build", en: "Tea or coffee?", a: "Čaj ili kafa", extra: ["i", "kuća"],
    },
    {
      t: "build", en: "Good day, how are you?", a: "Dobar dan kako ste", extra: ["noć", "hvala"],
    },
    {
      t: "translate", to: "bs", q: "Good night.", a: ["Laku noć"],
      why: "{noć} ends in the soft ć.",
    },
    {
      t: "translate", to: "bs", q: "Good day.", a: ["Dobar dan"],
    },
    {
      t: "translate", to: "en", q: "Hvala lijepo.",
      a: ["[Thank you|Thanks] [very much|so much|a lot]", "Many thanks"],
    },
  ],
};
