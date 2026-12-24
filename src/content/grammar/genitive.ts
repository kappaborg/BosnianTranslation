import type { GrammarTopic } from "@/lib/types";

export const genitive: GrammarTopic = {
  id: "genitive",
  title: "Genitive: of, from, none",
  bsTitle: "Genitiv",
  level: "A2",
  group: "Nouns & cases",
  summary: "Say where you are from, whose something is, how much you want and what there is none of.",
  blocks: [
    {
      k: "p",
      text: "The genitive is the busiest case in Bosnian. It covers English **of**, it follows words of quantity, it comes after {nema} (there is no), and more prepositions take it than any other case.",
    },
    { k: "h", text: "Singular endings" },
    {
      k: "table",
      head: ["Noun type", "Nominative", "Genitive", "Ending"],
      bsCols: [1, 2],
      rows: [
        ["Masculine", "grad, brat, prijatelj", "grad*a*, brat*a*, prijatelj*a*", "-a"],
        ["Neuter", "selo, more, mlijeko", "sel*a*, mor*a*, mlijek*a*", "-a"],
        ["Feminine in -a", "žena, kuća, voda", "žen*e*, kuć*e*, vod*e*", "-e"],
        ["Feminine in a consonant", "noć, ljubav", "noć*i*, ljubav*i*", "-i"],
      ],
    },
    {
      k: "tip",
      title: "You know half of it already",
      text: "The accusative of masculine people and animals is borrowed from the genitive: {Vidim brata} and {auto moga brata} use the same form.",
    },
    { k: "decl", noun: "grad" },
    { k: "h", text: "Plural: the ending -a" },
    {
      k: "table",
      head: ["Pattern", "Nominative plural", "Genitive plural"],
      bsCols: [1, 2],
      rows: [
        ["Most nouns: -a", "žene, gradovi, sela", "žen*a*, gradov*a*, sel*a*"],
        ["Two consonants at the end of the stem: an a slips in", "sestre, pisma, studenti, djevojke", "sest*a*r*a*, pis*a*m*a*, studen*a*t*a*, djevoj*a*k*a*"],
        ["Feminine in a consonant, and a few others: -i", "noći, ljudi, mjeseci, sati", "noć*i*, ljud*i*, mjesec*i*, sat*i*"],
      ],
    },
    { k: "decl", noun: "sestra" },
    { k: "h", text: "Use 1: of, belonging to" },
    {
      k: "p",
      text: "Where English says **of** or uses **'s**, Bosnian puts the second noun in the genitive, after the first.",
    },
    {
      k: "examples",
      items: [
        { bs: "auto moga *oca*", en: "my father's car" },
        { bs: "kraj *filma*", en: "the end of the film" },
        { bs: "glavni grad *Bosne*", en: "the capital of Bosnia" },
      ],
    },
    { k: "h", text: "Use 2: nema" },
    {
      k: "p",
      text: "{Nema} means **there is no** or **there are no**, and what is missing always stands in the genitive. It works for people too: {Amre nema} means Amra is not here.",
    },
    {
      k: "examples",
      items: [
        { bs: "Nema *hljeba*.", en: "There is no bread." },
        { bs: "U kući nema *mlijeka*.", en: "There is no milk in the house." },
        { bs: "Nemam *vremena*.", en: "I have no time.", note: "vrijeme → vremena" },
      ],
    },
    { k: "h", text: "Use 3: quantities" },
    {
      k: "p",
      text: "After any word that says how much or how many, the thing counted is in the genitive: singular for stuff you cannot count, plural for things you can.",
    },
    {
      k: "examples",
      items: [
        { bs: "čaša *vode*", en: "a glass of water" },
        { bs: "šolja *kafe*", en: "a cup of coffee" },
        { bs: "malo *šećera*", en: "a little sugar" },
        { bs: "kilogram *jabuka*", en: "a kilogram of apples" },
        { bs: "puno *ljudi*", en: "a lot of people" },
        { bs: "nekoliko *dana*", en: "a few days" },
      ],
    },
    {
      k: "tip",
      title: "Numbers",
      text: "From five upwards, numbers count as quantities and take the genitive plural: {pet gradova}, {deset žena}, {sto ljudi}. The numbers two, three and four have their own rule. See the lesson on numbers and counting.",
    },
    { k: "h", text: "Use 4: after prepositions" },
    {
      k: "table",
      head: ["Preposition", "Meaning", "Example"],
      bsCols: [0, 2],
      rows: [
        ["iz", "from, out of", "Ja sam iz *Bosne*."],
        ["od", "from (a person), of", "Poklon je od *sestre*."],
        ["do", "to, until, as far as", "Od Sarajeva do *Mostara*."],
        ["bez", "without", "Kafa bez *šećera*."],
        ["kod", "at someone's place", "Kod *doktora* sam."],
        ["blizu", "near", "Stanujem blizu *škole*."],
        ["pored", "next to", "Sjedim pored *prozora*."],
        ["ispred", "in front of", "Auto je ispred *kuće*."],
        ["iza", "behind", "Park je iza *škole*."],
        ["prije", "before", "Prije *posla* pijem kafu."],
        ["poslije", "after", "Poslije *škole* idemo kući."],
        ["oko", "around", "Šetamo oko *jezera*."],
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "Choose the form that follows iz.", bs: "Ja sam iz ___.",
      options: ["Bosna", "Bosne", "Bosni", "Bosnu"], a: 1,
      why: "iz takes the genitive; feminine -a becomes -e.",
    },
    {
      t: "choice", q: "There is no bread.", bs: "Nema ___.",
      options: ["hljeb", "hljeba", "hljebu", "hljebom"], a: 1,
      why: "What is missing after nema stands in the genitive.",
    },
    {
      t: "choice", q: "Five cities.", bs: "Pet ___.",
      options: ["grad", "grada", "gradovi", "gradova"], a: 3,
      why: "Numbers from five up take the genitive plural.",
    },
    {
      t: "fill", s: "Čaša ___, molim.", hint: "voda", a: ["vode"], en: "A glass of water, please.",
      why: "A quantity is followed by the genitive: vode.",
    },
    {
      t: "fill", s: "Sjedim pored ___.", hint: "prozor", a: ["prozora"], en: "I am sitting next to the window.",
      why: "pored takes the genitive; masculine nouns add -a.",
    },
    {
      t: "match", q: "Match each preposition to its meaning.",
      pairs: [["iz", "from, out of"], ["bez", "without"], ["kod", "at someone's place"], ["poslije", "after"], ["blizu", "near"], ["ispred", "in front of"]],
    },
    {
      t: "fill", s: "Imam puno ___.", hint: "prijatelj, plural", a: ["prijatelja"], en: "I have a lot of friends.",
      why: "puno + genitive plural: prijatelja.",
    },
    {
      t: "fill", s: "Ovo je auto moga ___.", hint: "otac", a: ["oca"], en: "This is my father's car.",
      why: "The a of otac drops out when an ending is added: oca.",
    },
    {
      t: "fill", s: "Imam pet ___.", hint: "sestra", a: ["sestara"], en: "I have five sisters.",
      why: "Genitive plural with an inserted a: sestara.",
    },
    {
      t: "fill", s: "Poslije ___ idemo kući.", hint: "posao", a: ["posla"], en: "After work we go home.",
      why: "poslije takes the genitive: posao → posla.",
    },
    {
      t: "build", en: "I am from Sarajevo.", a: "[Ja sam iz Sarajeva|Iz Sarajeva sam]", extra: ["Sarajevo", "Sarajevu"],
      why: "iz + genitive: Sarajevo → Sarajeva.",
    },
    {
      t: "build", en: "There is no milk in the house.", a: "[U kući nema mlijeka|Nema mlijeka u kući]", extra: ["mlijeko", "kuće"],
      why: "nema + genitive: mlijeka.",
    },
    {
      t: "build", en: "The park is behind the school.", a: "[Park je iza škole|Iza škole je park]", extra: ["škola", "školu"],
      why: "iza takes the genitive.",
    },
    {
      t: "translate", to: "bs", q: "I am from Bosnia.", a: ["Ja sam iz Bosne", "Iz Bosne sam"],
    },
    {
      t: "translate", to: "bs", q: "Coffee without sugar, please.",
      a: ["[Kafu|Kafa|Kahvu|Kahva] bez šećera, molim (vas)", "Molim (vas) [kafu|kahvu] bez šećera"],
      why: "bez takes the genitive: šećera.",
    },
    {
      t: "translate", to: "en", q: "Nema hljeba.",
      a: ["There is no bread", "There [is not|isn't] any bread", "[We are|We're] out of bread"],
    },
  ],
};
