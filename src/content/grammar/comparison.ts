import type { GrammarTopic } from "@/lib/types";

export const comparison: GrammarTopic = {
  id: "comparison",
  title: "Comparing: bigger, the biggest",
  bsTitle: "Komparacija pridjeva",
  level: "B1",
  group: "Describing",
  summary: "Compare people, places and things, and say which one is the best.",
  blocks: [
    {
      k: "p",
      text: "Adjectives have three steps: {star} (old), {stariji} (older), {najstariji} (the oldest). The comparative is still an adjective, so it agrees with its noun: {stariji brat}, {starija sestra}, {starije dijete}.",
    },
    { k: "h", text: "The usual ending: -iji" },
    {
      k: "p",
      text: "Most adjectives add {-iji} to the stem. If the masculine form has an {a} that disappears in other forms ({sretan, sretna}), it disappears here too.",
    },
    {
      k: "table",
      head: ["Adjective", "Comparative", "Meaning"],
      bsCols: [0, 1],
      rows: [
        ["nov", "nov*iji*", "newer"],
        ["star", "star*iji*", "older"],
        ["hladan", "hladn*iji*", "colder"],
        ["topao", "topl*iji*", "warmer"],
        ["sretan", "sretn*iji*", "happier"],
        ["jeftin", "jeftin*iji*", "cheaper"],
        ["zanimljiv", "zanimljiv*iji*", "more interesting"],
      ],
    },
    { k: "h", text: "Short adjectives: -ji with a sound change" },
    {
      k: "p",
      text: "Many short, common adjectives take {-ji}, and the {j} melts into the consonant before it. Adjectives ending in {-ok}, {-ak} or {-ek} lose that ending first.",
    },
    {
      k: "table",
      head: ["Adjective", "Comparative", "Meaning", "What happens"],
      bsCols: [0, 1],
      rows: [
        ["mlad", "*mlađi*", "younger", "d + j → đ"],
        ["brz", "*brži*", "faster", "z + j → ž"],
        ["skup", "*skuplji*", "more expensive", "p + j → plj"],
        ["jak", "*jači*", "stronger", "k + j → č"],
        ["tih", "*tiši*", "quieter", "h + j → š"],
        ["dug", "*duži*", "longer", "g + j → ž"],
        ["visok", "*viši*", "taller, higher", "-ok drops; s + j → š"],
        ["težak", "*teži*", "heavier, harder", "-ak drops"],
        ["kratak", "*kraći*", "shorter", "-ak drops; t + j → ć"],
        ["dalek", "*dalji*", "further", "-ek drops"],
      ],
    },
    {
      k: "tip",
      title: "Three adjectives take -ši",
      text: "{lak → lakši} (easier, lighter), {lijep → ljepši} (more beautiful), {mek → mekši} (softer). Note the shortened vowel in {ljepši}.",
    },
    { k: "h", text: "Irregular comparatives" },
    {
      k: "table",
      head: ["Adjective", "Comparative", "Superlative", "Meaning"],
      bsCols: [0, 1, 2],
      rows: [
        ["dobar", "*bolji*", "najbolji", "good, better, best"],
        ["loš", "*gori*", "najgori", "bad, worse, worst"],
        ["velik", "*veći*", "najveći", "big, bigger, biggest"],
        ["mali, malen", "*manji*", "najmanji", "small, smaller, smallest"],
      ],
    },
    { k: "h", text: "The superlative: naj-" },
    {
      k: "p",
      text: "Put {naj-} in front of the comparative and write it as one word: {najbolji}, {najveći}, {najljepši}, {najstariji}. If the comparative starts with {j}, both are written: {najjači} (the strongest).",
    },
    { k: "h", text: "Saying than" },
    {
      k: "p",
      text: "Before a noun or pronoun, use {od} with the genitive: {stariji od brata} (older than his brother), {viša od mene} (taller than me). Before an adverb, a phrase with a preposition or a whole clause, use {nego}: {bolje nego jučer} (better than yesterday), {ljepše nego u filmu} (nicer than in the film).",
    },
    {
      k: "examples",
      items: [
        { bs: "Moj brat je *stariji od* mene.", en: "My brother is older than me." },
        { bs: "Sarajevo je *veće od* Mostara.", en: "Sarajevo is bigger than Mostar." },
        { bs: "Danas je *toplije nego* jučer.", en: "Today is warmer than yesterday." },
        { bs: "Ovo je *najbolji* restoran u gradu.", en: "This is the best restaurant in town." },
        { bs: "Ko je *najmlađi* u porodici?", en: "Who is the youngest in the family?" },
        { bs: "Ova torba je *skuplja*, ali *ljepša*.", en: "This bag is more expensive, but nicer." },
      ],
    },
    { k: "h", text: "Comparing actions" },
    {
      k: "p",
      text: "The adverb is the neuter form of the comparative: {brže} (faster), {bolje} (better), {gore} (worse), {lakše} (more easily), {sporije} (more slowly). Two are worth memorising: {više} (more) and {manje} (less).",
    },
    {
      k: "tip",
      title: "Što prije",
      text: "{Što} plus a comparative means **as … as possible**: {što prije} (as soon as possible), {što više} (as much as possible). {Sve} plus a comparative means **more and more**: {sve bolje} (better and better).",
    },
  ],
  exercises: [
    {
      t: "choice", q: "What is the comparative of mlad?",
      options: ["mlađi", "mladiji", "mladši", "mlaji"], a: 0,
      why: "d + j melts into đ: mlađi.",
    },
    {
      t: "choice", q: "Which is the correct way to write “the most beautiful city”?",
      options: ["najljepši grad", "naj ljepši grad", "najlijepi grad", "više lijep grad"], a: 0,
      why: "naj- is written together with the comparative ljepši.",
    },
    {
      t: "fill", s: "Sarajevo je ___ od Mostara.", hint: "velik", a: ["veće"], en: "Sarajevo is bigger than Mostar.",
      why: "velik → veći; Sarajevo is neuter, so veće.",
    },
    {
      t: "fill", s: "Ona je ___ učenica u razredu.", hint: "dobar, superlative", a: ["najbolja"], en: "She is the best pupil in the class.",
      why: "naj- + bolji, feminine: najbolja.",
    },
    {
      t: "fill", s: "Danas je ___ nego jučer.", hint: "hladno", a: ["hladnije"], en: "Today it is colder than yesterday.",
      why: "The adverb is the neuter comparative: hladnije.",
    },
    {
      t: "fill", s: "Amra je viša od ___.", hint: "brat", a: ["brata"], en: "Amra is taller than her brother.",
      why: "od takes the genitive: brat → brata.",
    },
    {
      t: "build", en: "This book is more interesting.", a: "Ova knjiga je zanimljivija", extra: ["zanimljiviji", "od"],
      why: "knjiga is feminine, so the comparative ends in -a.",
    },
    {
      t: "build", en: "My sister is younger than me.", a: "Moja sestra je mlađa od mene", extra: ["mlađi", "nego"],
      why: "Before a pronoun, than is od + genitive: od mene.",
    },
    {
      t: "build", en: "This is the best restaurant in town.", a: "Ovo je najbolji restoran u gradu", extra: ["najbolja", "grad"],
      why: "restoran is masculine: najbolji; location takes u + locative: u gradu.",
    },
    {
      t: "build", en: "Speak more slowly, please.", a: "[Govorite sporije molim vas|Molim vas govorite sporije]", extra: ["spor", "sporiji"],
      why: "With a verb you need the adverb: sporije.",
    },
    {
      t: "translate", to: "bs", q: "This house is bigger.",
      a: ["Ova kuća je veća", "Ova je kuća veća"],
      why: "velik → veći; kuća is feminine: veća.",
    },
    {
      t: "translate", to: "bs", q: "He is the oldest.",
      a: ["On je najstariji", "Najstariji je"],
      why: "naj- + stariji, written as one word.",
    },
    {
      t: "translate", to: "bs", q: "Tea is cheaper than coffee.",
      a: ["Čaj je jeftiniji od [kafe|kahve]", "Čaj je jeftiniji nego [kafa|kahva]"],
      why: "od + genitive: kafa → od kafe.",
    },
    {
      t: "translate", to: "en", q: "Ovo je najljepši grad.",
      a: ["This is the [most beautiful|prettiest|loveliest|nicest] [city|town]"],
    },
    {
      t: "translate", to: "en", q: "Dođi što prije.",
      a: ["Come as soon as [possible|you can]", "Come as early as [possible|you can]"],
    },
    {
      t: "match", q: "Match each comparative to its meaning.",
      pairs: [["bolji", "better"], ["gori", "worse"], ["veći", "bigger"], ["manji", "smaller"], ["ljepši", "more beautiful"], ["lakši", "easier"]],
    },
  ],
};
