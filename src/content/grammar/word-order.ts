import type { GrammarTopic } from "@/lib/types";

export const wordOrder: GrammarTopic = {
  id: "word-order",
  title: "Word order and the short words",
  bsTitle: "Red riječi i enklitike",
  level: "A2",
  group: "Building sentences",
  summary: "Arrange a sentence naturally and put short words like sam, se, ga and mi where they belong.",
  blocks: [
    {
      k: "p",
      text: "The neutral order is the same as in English: subject, verb, object. But because case endings show who does what to whom, the words can move without changing the basic meaning. What changes is the emphasis: the new or most important information usually comes last.",
    },
    {
      k: "examples",
      items: [
        { bs: "Amra čita *knjigu*.", en: "Amra is reading a book.", note: "neutral" },
        { bs: "Knjigu čita *Amra*.", en: "It is Amra who is reading the book." },
        { bs: "Amra knjigu *čita*.", en: "Amra is reading the book (not doing something else with it)." },
      ],
    },
    { k: "h", text: "The short words" },
    {
      k: "p",
      text: "One group of words is not free at all. These short, unstressed words (linguists call them clitics, {enklitike}) cannot stand alone or open a sentence. They lean on the word before them.",
    },
    {
      k: "table",
      head: ["Kind", "Forms"],
      bsCols: [1],
      rows: [
        ["Question word", "li"],
        ["Short verbs", "sam, si, je, smo, ste, su; ću, ćeš, će, ćemo, ćete, će; bih, bi, bismo, biste"],
        ["To whom (dative)", "mi, ti, mu, joj, nam, vam, im"],
        ["Whom, what (accusative)", "me, te, ga, je, nas, vas, ih"],
        ["Reflexive", "se"],
      ],
    },
    { k: "h", text: "Rule one: second place" },
    {
      k: "p",
      text: "The short words come immediately after the first element of the sentence. That element can be one word or one whole phrase, such as {moj brat} or {u Sarajevu}.",
    },
    {
      k: "examples",
      items: [
        { bs: "Ja *sam* umoran.", en: "I am tired." },
        { bs: "Umoran *sam*.", en: "I am tired.", note: "no pronoun: the adjective comes first" },
        { bs: "Danas *sam* umoran.", en: "I am tired today." },
        { bs: "Moj brat *je* doktor.", en: "My brother is a doctor.", note: "a phrase counts as one element" },
        { bs: "Kako *se* zoveš?", en: "What is your name?" },
        { bs: "Znam da *si* umoran.", en: "I know that you are tired.", note: "after da, the count starts again" },
      ],
    },
    {
      k: "tip",
      title: "After i and a",
      text: "The conjunctions {i} (and) and {a} (and, whereas) do not count as a first element, so a short word cannot follow them directly: {…i vidio sam ga}, not {…i sam ga vidio}. After {da}, {jer}, {kad}, {ako} and {što} the short words come straight away.",
    },
    { k: "h", text: "Rule two: a fixed order inside the group" },
    {
      k: "p",
      text: "When several short words meet, they line up in a fixed order: {li}, then the short verb, then dative, then accusative, then {se}. The one exception is {je} (is): it goes to the very end.",
    },
    {
      k: "table",
      head: ["1", "2", "3", "4", "5", "6"],
      bsCols: [0, 1, 2, 3, 4, 5],
      rows: [
        ["li", "sam, si, smo, ste, su, ću, ćeš… bih, bi…", "mi, ti, mu, joj, nam, vam, im", "me, te, ga, je, nas, vas, ih", "se", "je"],
      ],
    },
    {
      k: "examples",
      items: [
        { bs: "Dao *sam mu ga*.", en: "I gave it to him.", note: "verb, dative, accusative" },
        { bs: "Vidio *ga je*.", en: "He saw him.", note: "je goes last" },
        { bs: "Da *li si mu ga* dao?", en: "Did you give it to him?" },
        { bs: "Sviđa *mi se*.", en: "I like it.", note: "dative, then se" },
        { bs: "Rekla *mi je*.", en: "She told me." },
        { bs: "Vidjet *ću te* sutra.", en: "I will see you tomorrow." },
      ],
    },
    { k: "h", text: "Joining sentences" },
    {
      k: "table",
      head: ["Bosnian", "English", "Example"],
      bsCols: [0, 2],
      rows: [
        ["i", "and", "Pijem kafu *i* čitam."],
        ["a", "and, whereas (contrast)", "Ja radim, *a* ti spavaš."],
        ["ali", "but", "Umoran sam, *ali* idem."],
        ["ili", "or", "Čaj *ili* kafa?"],
        ["jer, zato što", "because", "Ne idem *jer* radim."],
        ["da", "that", "Mislim *da* je kod kuće."],
        ["kad", "when", "Javi se *kad* dođeš."],
        ["ako", "if", "Dođi *ako* možeš."],
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "Which sentence is correct?",
      options: ["Ja sam umoran.", "Sam umoran.", "Ja umoran sam.", "Sam ja umoran."], a: 0,
      why: "sam cannot come first; it follows the first word.",
    },
    {
      t: "choice", q: "Which sentence means “He saw me”?",
      options: ["Vidio me je.", "Vidio je me.", "Je me vidio.", "Me je vidio."], a: 0,
      why: "je is the exception: it goes to the end of the group.",
    },
    {
      t: "choice", q: "Which sentence means “I gave it to him”?",
      options: ["Dao sam mu ga.", "Dao sam ga mu.", "Dao mu ga sam.", "Dao mu sam ga."], a: 0,
      why: "Order: short verb, dative (mu), accusative (ga).",
    },
    {
      t: "fill", s: "Znam da ___ umoran.", hint: "biti, ti", a: ["si"], en: "I know that you are tired.",
      why: "After da the short verb follows immediately.",
    },
    {
      t: "fill", s: "Ne mogu doći ___ radim.", a: ["jer", "zato što"], en: "I cannot come because I am working.",
      why: "jer (or zato što) gives the reason.",
    },
    {
      t: "fill", s: "Ja pijem kafu, ___ ona pije čaj.", a: ["a"], en: "I drink coffee, and she drinks tea.",
      why: "a links two statements that contrast with each other.",
    },
    {
      t: "build", en: "My sister is a teacher.", a: "[Moja sestra je učiteljica|Moja je sestra učiteljica]", extra: ["sam", "moj"],
      why: "The phrase moja sestra counts as the first element.",
    },
    {
      t: "build", en: "Did you give it to him?", a: "Da li si mu ga dao", extra: ["dati", "njega"],
      why: "Order: li, short verb si, dative mu, accusative ga.",
    },
    {
      t: "build", en: "I think that he will come.", a: "Mislim da će doći", extra: ["je", "dođe"],
      why: "After da the short verb će follows immediately.",
    },
    {
      t: "build", en: "She told me yesterday.", a: "[Jučer mi je rekla|Rekla mi je jučer]", extra: ["sam", "me"],
      why: "Dative mi comes before je.",
    },
    {
      t: "translate", to: "bs", q: "I saw her.",
      a: ["[Vidio|Vidjela] sam je", "Ja sam je [vidio|vidjela]"],
      why: "Short verb, then the accusative pronoun: sam je.",
    },
    {
      t: "translate", to: "bs", q: "Where were you yesterday?",
      a: ["Gdje si [bio|bila] jučer", "Gdje si jučer [bio|bila]", "Gdje ste [bili|bile] jučer", "Gdje ste jučer [bili|bile]"],
      why: "The short verb follows the question word.",
    },
    {
      t: "translate", to: "bs", q: "He is at home today.",
      a: ["On je danas kod kuće", "On je kod kuće danas", "Danas je kod kuće", "Danas je on kod kuće", "Kod kuće je danas"],
      why: "je always takes the second place.",
    },
    {
      t: "translate", to: "en", q: "Dala sam mu knjigu.",
      a: ["I gave him [the|a] book", "I gave [the|a] book to him", "I have given him [the|a] book"],
    },
    {
      t: "translate", to: "en", q: "Ne znam gdje je.",
      a: ["I do not know where [he|she|it] is"],
    },
    {
      t: "match", q: "Match each linking word to its meaning.",
      pairs: [["i", "and"], ["ali", "but"], ["ili", "or"], ["jer", "because"], ["ako", "if"], ["kad", "when"]],
    },
  ],
};
