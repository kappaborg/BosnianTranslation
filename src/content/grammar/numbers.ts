import type { GrammarTopic } from "@/lib/types";

export const numbers: GrammarTopic = {
  id: "numbers",
  title: "Numbers and counting",
  bsTitle: "Brojevi",
  level: "A1",
  group: "Describing",
  summary: "Count, give prices, say your age and tell the time.",
  blocks: [
    { k: "h", text: "Zero to twenty" },
    {
      k: "table",
      head: ["", "0–10", "", "11–21"],
      bsCols: [1, 3],
      rows: [
        ["0", "nula", "11", "jedanaest"],
        ["1", "jedan", "12", "dvanaest"],
        ["2", "dva", "13", "trinaest"],
        ["3", "tri", "14", "četrnaest"],
        ["4", "četiri", "15", "petnaest"],
        ["5", "pet", "16", "šesnaest"],
        ["6", "šest", "17", "sedamnaest"],
        ["7", "sedam", "18", "osamnaest"],
        ["8", "osam", "19", "devetnaest"],
        ["9", "devet", "20", "dvadeset"],
        ["10", "deset", "21", "dvadeset jedan"],
      ],
    },
    {
      k: "tip",
      title: "The teens",
      text: "11 to 19 are the single number plus {-naest}: {tri → trinaest}, {pet → petnaest}. Three of them shorten a little: {jedanaest}, {četrnaest}, {šesnaest}.",
    },
    { k: "h", text: "Tens, hundreds, thousands" },
    {
      k: "table",
      head: ["", "Tens", "", "Hundreds and up"],
      bsCols: [1, 3],
      rows: [
        ["20", "dvadeset", "100", "sto"],
        ["30", "trideset", "200", "dvjesto"],
        ["40", "četrdeset", "300", "tristo"],
        ["50", "pedeset", "400", "četiristo"],
        ["60", "šezdeset", "500", "petsto"],
        ["70", "sedamdeset", "1000", "hiljada"],
        ["80", "osamdeset", "2000", "dvije hiljade"],
        ["90", "devedeset", "1 000 000", "milion"],
      ],
    },
    {
      k: "p",
      text: "Larger numbers are read in order, biggest part first: 25 is {dvadeset pet}, 148 is {sto četrdeset osam}, 2026 is {dvije hiljade dvadeset šest}. Many speakers add {i} before the last part: {dvadeset i pet}.",
    },
    { k: "h", text: "One and two have gender" },
    {
      k: "table",
      head: ["", "Masculine", "Feminine", "Neuter"],
      bsCols: [1, 2, 3],
      rows: [
        ["1", "*jedan* grad", "*jedna* knjiga", "*jedno* selo"],
        ["2", "*dva* grada", "*dvije* knjige", "*dva* sela"],
      ],
    },
    { k: "h", text: "The counting rule" },
    {
      k: "p",
      text: "The form of the noun depends on the number in front of it. After 1 the noun stays in its dictionary form. After 2, 3 and 4 it takes the genitive singular. From 5 upwards it takes the genitive plural.",
    },
    {
      k: "table",
      head: ["Number", "Noun form", "Masculine", "Feminine", "Neuter"],
      bsCols: [2, 3, 4],
      rows: [
        ["1", "nominative singular", "jedan grad", "jedna knjiga", "jedno selo"],
        ["2, 3, 4", "genitive singular", "dva grad*a*", "dvije knjig*e*", "dva sel*a*"],
        ["5 and up", "genitive plural", "pet grad*ova*", "pet knjig*a*", "pet sel*a*"],
      ],
    },
    {
      k: "p",
      text: "Only the last word of the number counts. 21 behaves like 1: {dvadeset jedan grad}. 22 behaves like 2: {dvadeset dvije knjige}. 25 behaves like 5: {dvadeset pet knjiga}. The teens, 11 to 19, always take the genitive plural: {dvanaest gradova}.",
    },
    {
      k: "tip",
      title: "Three nouns you will count every day",
      text: "{marka} (mark): jedna marka, dvije marke, pet maraka. {godina} (year): jedna godina, dvije godine, pet godina. {sat} (hour): jedan sat, dva sata, pet sati.",
    },
    { k: "h", text: "Prices" },
    {
      k: "p",
      text: "The currency of Bosnia and Herzegovina is the convertible mark, {konvertibilna marka}, written KM. One mark has 100 {feninga}. Ask {Koliko košta…?} (How much does … cost?) or simply {Koliko je ovo?} (How much is this?).",
    },
    {
      k: "examples",
      items: [
        { bs: "Koliko košta kafa? — *Dvije marke*.", en: "How much is a coffee? — Two marks." },
        { bs: "Hljeb košta *jednu marku*.", en: "Bread costs one mark.", note: "as an object: jedna marka → jednu marku" },
        { bs: "Karta košta *dvadeset maraka*.", en: "The ticket costs twenty marks." },
      ],
    },
    { k: "h", text: "Age" },
    {
      k: "p",
      text: "Bosnian says **I have** so many years: {Koliko imaš godina?} (How old are you?) {Imam trideset godina.} (I am thirty.) The counting rule applies: {dvadeset dvije godine}, {dvadeset pet godina}.",
    },
    { k: "h", text: "Telling the time" },
    {
      k: "p",
      text: "Ask {Koliko je sati?} (What time is it?). Answer with the number and {sat}: {Sada je jedan sat}, {Sada su dva sata}, {Sada je pet sati}. For **at** a time, use {u}: {u osam sati}, or just {u osam}. Minutes follow with {i}: {osam i petnaest} is 8:15.",
    },
    {
      k: "tip",
      title: "Half past",
      text: "{pola} (half) looks forward to the next hour: {pola devet} is 8:30, half of the ninth hour. If that feels risky, say {osam i trideset}.",
    },
    {
      k: "examples",
      items: [
        { bs: "Imam *dva brata* i *tri sestre*.", en: "I have two brothers and three sisters." },
        { bs: "Sedmica ima *sedam dana*.", en: "A week has seven days." },
        { bs: "Imam *trideset godina*.", en: "I am thirty years old." },
        { bs: "Autobus dolazi *u devet sati*.", en: "The bus arrives at nine o'clock." },
        { bs: "Čekam *pet minuta*.", en: "I have been waiting for five minutes." },
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "Which number is 14?",
      options: ["četrdeset", "četrnaest", "četiri", "četiristo"], a: 1,
      why: "The teens end in -naest: četrnaest. {četrdeset} is 40.",
    },
    {
      t: "choice", q: "Choose the number that fits.", bs: "Imam ___ sestre.",
      options: ["dva", "pet", "jedna", "dvije"], a: 3,
      why: "{sestre} is the form used after 2, 3 and 4, and two is {dvije} with feminine nouns.",
    },
    {
      t: "choice", q: "Choose the right form of {grad} after {pet}.", bs: "Pet ___.",
      options: ["grad", "grada", "gradova", "gradovi"], a: 2,
      why: "From 5 upwards the noun takes the genitive plural: pet gradova.",
    },
    {
      t: "fill", s: "Imam dva ___.", hint: "brat", a: ["brata"], en: "I have two brothers.",
      why: "After 2, 3 and 4 the noun takes the genitive singular: brata.",
    },
    {
      t: "fill", s: "Imam tri ___.", hint: "knjiga", a: ["knjige"], en: "I have three books.",
      why: "After 2, 3 and 4 the noun takes the genitive singular: knjige.",
    },
    {
      t: "fill", s: "Sedmica ima sedam ___.", hint: "dan", a: ["dana"], en: "A week has seven days.",
      why: "From 5 upwards the noun takes the genitive plural: dana.",
    },
    {
      t: "fill", s: "Kafa košta ___ marke.", hint: "2", a: ["dvije"], en: "A coffee costs two marks.",
      why: "{marka} is feminine, so two is {dvije}.",
    },
    {
      t: "fill", s: "Sada je pet ___.", hint: "sat", a: ["sati"], en: "It is five o'clock now.",
      why: "jedan sat, dva sata, pet sati.",
    },
    {
      t: "build", en: "I have two sisters.", a: "(Ja) imam dvije sestre", extra: ["dva", "sestara"],
      why: "Feminine: dvije, followed by the genitive singular sestre.",
    },
    {
      t: "build", en: "A coffee costs three marks.", a: "Kafa košta tri marke", extra: ["maraka", "marka"],
      why: "After 3 the noun takes the genitive singular: marke.",
    },
    {
      t: "build", en: "How old are you?", a: "[Koliko imaš godina|Koliko godina imaš]", extra: ["godine", "si"],
      why: "{koliko} works like 5 and up: it takes the genitive plural godina.",
    },
    {
      t: "translate", to: "bs", q: "I have five books.", a: ["(Ja) imam pet knjiga"],
      why: "From 5 upwards the noun takes the genitive plural: knjiga.",
    },
    {
      t: "translate", to: "bs", q: "What time is it?", a: ["Koliko je sati"],
    },
    {
      t: "translate", to: "en", q: "Imam tri brata.",
      a: ["I have three brothers", "I have got three brothers", "I've got three brothers"],
    },
    {
      t: "translate", to: "en", q: "Voda košta jednu marku.",
      a: ["(The) water costs [one|a|1] mark"],
    },
    {
      t: "match", q: "Match the numbers.",
      pairs: [["devet", "9"], ["dvanaest", "12"], ["devetnaest", "19"], ["dvadeset", "20"], ["devedeset", "90"], ["dvjesto", "200"]],
    },
  ],
};
