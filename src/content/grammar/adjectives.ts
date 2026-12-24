import type { GrammarTopic } from "@/lib/types";

export const adjectives: GrammarTopic = {
  id: "adjectives",
  title: "Adjectives",
  bsTitle: "Pridjevi",
  level: "A1",
  group: "Describing",
  summary: "Describe people, places and things with adjectives that match the noun.",
  blocks: [
    {
      k: "p",
      text: "An adjective always matches its noun in gender and number. The dictionary gives the masculine singular; the other forms add an ending.",
    },
    {
      k: "table",
      head: ["", "Masculine", "Feminine", "Neuter"],
      bsCols: [1, 2, 3],
      rows: [
        ["Singular", "dobar grad", "dobr*a* kuća", "dobr*o* selo"],
        ["Plural", "dobr*i* gradovi", "dobr*e* kuće", "dobr*a* sela"],
      ],
    },
    {
      k: "tip",
      title: "The endings rhyme with the nouns",
      text: "Feminine {-a} goes with nouns in -a, neuter {-o} with nouns in -o. In the plural the adjective takes {-i}, {-e}, {-a}, just like {gradovi}, {kuće}, {sela}.",
    },
    { k: "h", text: "The fleeting a" },
    {
      k: "p",
      text: "Many adjectives have an {a} before the last consonant in the masculine. It drops out as soon as an ending is added.",
    },
    {
      k: "table",
      head: ["Masculine", "Feminine", "Neuter", "Meaning"],
      bsCols: [0, 1, 2],
      rows: [
        ["dob*a*r", "dobra", "dobro", "good"],
        ["sret*a*n", "sretna", "sretno", "happy"],
        ["umor*a*n", "umorna", "umorno", "tired"],
        ["glad*a*n", "gladna", "gladno", "hungry"],
        ["hlad*a*n", "hladna", "hladno", "cold"],
        ["top*a*o", "topla", "toplo", "warm"],
        ["tež*a*k", "teška", "teško", "hard, heavy"],
      ],
    },
    { k: "h", text: "Neuter in -e" },
    {
      k: "p",
      text: "After a soft consonant (č, ć, đ, š, ž, j, lj, nj) the neuter ending is {-e}, not {-o}: {vruć → vruće} (hot), {loš → loše} (bad), {svjež → svježe} (fresh). So it is {vruće mlijeko} and {loše vrijeme}.",
    },
    { k: "h", text: "Before the noun or after biti" },
    {
      k: "p",
      text: "An adjective stands in front of its noun, as in English: {dobra kafa}. It can also follow {biti}: {Kafa je dobra}. It agrees with the noun in both places.",
    },
    {
      k: "examples",
      items: [
        { bs: "Ovo je *lijep* grad.", en: "This is a beautiful city." },
        { bs: "Sarajevo je *lijepo*.", en: "Sarajevo is beautiful.", note: "Sarajevo ends in -o, so it is neuter" },
        { bs: "Kafa je *vruća*.", en: "The coffee is hot." },
        { bs: "Moja sestra je *umorna*.", en: "My sister is tired." },
        { bs: "Ovi ljudi su *dobri*.", en: "These people are good." },
        { bs: "Knjige su *skupe*.", en: "The books are expensive." },
      ],
    },
    {
      k: "tip",
      title: "Talking about yourself",
      text: "The adjective matches the speaker. A man says {Umoran sam} and {Gladan sam}; a woman says {Umorna sam} and {Gladna sam}.",
    },
    {
      k: "tip",
      title: "Nov or novi?",
      text: "Masculine adjectives have a short form ({nov}, {velik}, {star}) and a long form in -i ({novi}, {veliki}, {stari}). You will hear both: {Grad je velik} and {Grad je veliki}. A few adjectives only have the long form: {mali} (small), {bosanski} (Bosnian), {engleski} (English).",
    },
    { k: "h", text: "Common opposites" },
    {
      k: "table",
      head: ["Adjective", "Meaning", "Opposite", "Meaning"],
      bsCols: [0, 2],
      rows: [
        ["velik", "big", "mali", "small"],
        ["dobar", "good", "loš", "bad"],
        ["nov", "new", "star", "old"],
        ["mlad", "young", "star", "old"],
        ["lijep", "beautiful", "ružan", "ugly"],
        ["topao", "warm", "hladan", "cold"],
        ["skup", "expensive", "jeftin", "cheap"],
        ["brz", "fast", "spor", "slow"],
        ["lak (lahak)", "easy, light", "težak", "hard, heavy"],
        ["dug", "long", "kratak", "short"],
        ["sretan", "happy", "tužan", "sad"],
      ],
    },
    { k: "h", text: "A first look at the accusative" },
    {
      k: "p",
      text: "When the noun is the object of a verb, the adjective changes together with it. For now, notice three patterns: feminine {-a} becomes {-u}, masculine nouns for people and animals take {-og}, and everything else stays as it is.",
    },
    {
      k: "table",
      head: ["Noun type", "Subject", "Object", "Meaning"],
      bsCols: [1, 2],
      rows: [
        ["feminine", "dobra kafa", "Pijem dobr*u* kaf*u*.", "I am drinking good coffee."],
        ["masculine, person or animal", "dobar prijatelj", "Imam dobr*og* prijatelj*a*.", "I have a good friend."],
        ["masculine, thing", "dobar film", "Gledam dobar film.", "I am watching a good film."],
        ["neuter", "hladno mlijeko", "Pijem hladno mlijeko.", "I am drinking cold milk."],
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "Choose the form that agrees with {kuća}.", bs: "Kuća je ___.",
      options: ["velik", "velika", "veliko", "veliki"], a: 1,
      why: "{kuća} is feminine, so the adjective ends in -a.",
    },
    {
      t: "choice", q: "Choose the form that agrees with {gradovi}.", bs: "Gradovi su ___.",
      options: ["lijep", "lijepa", "lijepe", "lijepi"], a: 3,
      why: "Masculine plural adjectives end in -i.",
    },
    {
      t: "fill", s: "Kafa je ___.", hint: "vruć", a: ["vruća"], en: "The coffee is hot.",
      why: "{kafa} is feminine: vruća.",
    },
    {
      t: "fill", s: "Amra je ___.", hint: "sretan", a: ["sretna"], en: "Amra is happy.",
      why: "Feminine -a, and the fleeting a drops out: sretan → sretna.",
    },
    {
      t: "fill", s: "Vrijeme je danas ___.", hint: "loš", a: ["loše"], en: "The weather is bad today.",
      why: "{vrijeme} is neuter, and after the soft š the ending is -e: loše.",
    },
    {
      t: "fill", s: "Pijem ___ kafu.", hint: "dobar", a: ["dobru"], en: "I am drinking good coffee.",
      why: "The object {kafu} is feminine accusative, so the adjective takes -u too.",
    },
    {
      t: "choice", q: "Choose the form that goes with the object {prijatelja}.", bs: "Imam ___ prijatelja.",
      options: ["dobar", "dobru", "dobrog", "dobro"], a: 2,
      why: "Masculine nouns for people take -og on the adjective when they are the object.",
    },
    {
      t: "choice", q: "What is the opposite of {skup}?",
      options: ["star", "jeftin", "spor", "mali"], a: 1,
      why: "{skup} is expensive, {jeftin} is cheap.",
    },
    {
      t: "build", en: "This is a beautiful city.", a: "Ovo je lijep grad", extra: ["lijepa", "lijepo"],
      why: "{grad} is masculine, so the adjective has no ending.",
    },
    {
      t: "build", en: "My sister is tired.", a: "Moja sestra je umorna", extra: ["umoran", "umorno"],
      why: "{sestra} is feminine: umorna.",
    },
    {
      t: "build", en: "We are watching a good film.", a: "(Mi) gledamo dobar film", extra: ["dobru", "dobra"],
      why: "A masculine thing as object keeps its dictionary form: dobar film.",
    },
    {
      t: "translate", to: "bs", q: "The house is old.", a: ["Kuća je stara"],
    },
    {
      t: "translate", to: "bs", q: "The tea is cold.", a: ["Čaj je hladan"],
      why: "{čaj} is masculine, so the adjective keeps its dictionary form.",
    },
    {
      t: "translate", to: "bs", q: "I have a new book.", a: ["(Ja) imam novu knjigu"],
      why: "Feminine object: nova knjiga → novu knjigu.",
    },
    {
      t: "translate", to: "en", q: "Sarajevo je lijepo.",
      a: ["Sarajevo is [beautiful|pretty|nice|lovely]"],
    },
    {
      t: "match", q: "Match each adjective to its meaning.",
      pairs: [["velik", "big"], ["mali", "small"], ["skup", "expensive"], ["jeftin", "cheap"], ["star", "old"], ["nov", "new"]],
    },
  ],
};
