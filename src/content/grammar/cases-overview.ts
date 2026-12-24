import type { GrammarTopic } from "@/lib/types";

export const casesOverview: GrammarTopic = {
  id: "cases-overview",
  title: "The seven cases",
  bsTitle: "Padeži",
  level: "A2",
  group: "Nouns & cases",
  summary: "Understand what a case is, what each of the seven does, and in which order to learn them.",
  blocks: [
    {
      k: "p",
      text: "A case is the form a noun takes to show its job in the sentence. English keeps a trace of this in its pronouns: **he** sees me, but I see **him**. Bosnian does the same with every noun, and it has seven such forms.",
    },
    {
      k: "p",
      text: "Because the ending carries the meaning, word order is free to do other work, such as emphasis. Both sentences below say that Amra loves Emir. The ending {-a} on {Emira} marks him as the one who is loved, wherever he stands.",
    },
    {
      k: "examples",
      items: [
        { bs: "Amra voli *Emira*.", en: "Amra loves Emir.", note: "neutral order" },
        { bs: "*Emira* voli Amra.", en: "It is Emir that Amra loves.", note: "same meaning, Emir emphasised" },
        { bs: "Emir voli *Amru*.", en: "Emir loves Amra.", note: "now Amra carries the object ending" },
      ],
    },
    { k: "h", text: "The seven cases at a glance" },
    {
      k: "table",
      head: ["Case", "Bosnian name", "Answers", "Its main job"],
      bsCols: [1, 2],
      rows: [
        ["Nominative", "nominativ", "ko? šta?", "The subject; the dictionary form"],
        ["Genitive", "genitiv", "koga? čega?", "Of, from, quantities, “there is no”"],
        ["Dative", "dativ", "kome? čemu?", "To or for someone"],
        ["Accusative", "akuzativ", "koga? šta?", "The direct object; a destination"],
        ["Vocative", "vokativ", "hej!", "Calling or addressing someone"],
        ["Instrumental", "instrumental", "s kim? čime?", "With someone; by means of something"],
        ["Locative", "lokativ", "gdje? o kome? o čemu?", "Where something is; what you talk about"],
      ],
    },
    { k: "h", text: "One friend, seven jobs" },
    {
      k: "examples",
      items: [
        { bs: "*Prijatelj* živi u Mostaru.", en: "A friend lives in Mostar.", note: "nominative" },
        { bs: "Ovo je kuća mog *prijatelja*.", en: "This is my friend's house.", note: "genitive" },
        { bs: "Pišem *prijatelju*.", en: "I am writing to a friend.", note: "dative" },
        { bs: "Vidim *prijatelja*.", en: "I see a friend.", note: "accusative" },
        { bs: "*Prijatelju*, gdje si?", en: "Friend, where are you?", note: "vocative" },
        { bs: "Idem u kino s *prijateljem*.", en: "I am going to the cinema with a friend.", note: "instrumental" },
        { bs: "Govorimo o *prijatelju*.", en: "We are talking about a friend.", note: "locative" },
      ],
    },
    { k: "decl", noun: "prijatelj" },
    { k: "h", text: "The same with a thing" },
    {
      k: "examples",
      items: [
        { bs: "*Knjiga* je na stolu.", en: "The book is on the table.", note: "nominative" },
        { bs: "Nema *knjige*.", en: "There is no book.", note: "genitive" },
        { bs: "Radujem se *knjizi*.", en: "I am looking forward to the book.", note: "dative" },
        { bs: "Čitam *knjigu*.", en: "I am reading a book.", note: "accusative" },
        { bs: "Idem u školu s *knjigom*.", en: "I am going to school with a book.", note: "instrumental" },
        { bs: "Govorimo o *knjizi*.", en: "We are talking about the book.", note: "locative" },
      ],
    },
    { k: "decl", noun: "knjiga" },
    {
      k: "tip",
      title: "Fewer forms than it looks",
      text: "Seven cases in two numbers would be fourteen forms, but many coincide. The dative and locative are always the same. In the plural the dative, instrumental and locative share one form ({prijateljima}, {knjigama}). The vocative is mostly for people.",
    },
    { k: "h", text: "What decides the case?" },
    {
      k: "p",
      text: "Three things. The **job** of the noun: subject, object, receiver. The **verb**: {pomoći} (to help) asks for the dative. And above all the **preposition**: {iz} always takes the genitive, {o} always the locative. Adjectives and words like {moj} change together with their noun: {mog prijatelja}, {mojoj sestri}.",
    },
    { k: "h", text: "A sensible order to learn them" },
    {
      k: "table",
      head: ["Step", "Case", "What it unlocks"],
      rows: [
        ["1", "Nominative", "Naming things and saying who does what"],
        ["2", "Accusative", "Objects: I drink coffee, I see my brother"],
        ["3", "Locative", "Where you live, work and are"],
        ["4", "Genitive", "From, of, without, quantities, numbers"],
        ["5", "Instrumental", "With whom, by bus, with milk"],
        ["6", "Dative", "Giving, helping, “I like”, “I am cold”"],
        ["7", "Vocative", "Addressing people politely"],
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "Which case does the subject of a sentence take?", optLang: "en",
      options: ["Nominative", "Accusative", "Genitive", "Locative"], a: 0,
      why: "The nominative is the subject form and the form you find in a dictionary.",
    },
    {
      t: "choice", q: "Which case is knjigu in this sentence?", bs: "Čitam knjigu.", optLang: "en",
      options: ["Nominative", "Dative", "Accusative", "Instrumental"], a: 2,
      why: "The book is what is being read: the direct object, so accusative.",
    },
    {
      t: "choice", q: "Which questions does the genitive answer?",
      options: ["koga? čega?", "ko? šta?", "kome? čemu?", "s kim? čime?"], a: 0,
      why: "Genitive: koga? čega? (of whom? of what?).",
    },
    {
      t: "choice", q: "Choose the dative: I am writing to a friend.", bs: "Pišem ___.",
      options: ["prijatelj", "prijatelja", "prijatelju", "prijateljem"], a: 2,
      why: "The receiver takes the dative: prijatelju.",
    },
    {
      t: "fill", s: "Govorimo o ___.", hint: "knjiga", a: ["knjizi"], en: "We are talking about the book.",
      why: "o takes the locative, and g becomes z before -i: knjizi.",
    },
    {
      t: "fill", s: "Vidim ___.", hint: "prijatelj", a: ["prijatelja"], en: "I see a friend.",
      why: "Direct object, a male person: accusative in -a.",
    },
    {
      t: "fill", s: "Idem u kino s ___.", hint: "prijatelj", a: ["prijateljem"], en: "I am going to the cinema with a friend.",
      why: "s (with) takes the instrumental; after a soft consonant the ending is -em.",
    },
    {
      t: "fill", s: "___ je na stolu.", hint: "knjiga", a: ["Knjiga"], en: "The book is on the table.",
      why: "The subject stays in the nominative.",
    },
    {
      t: "match", q: "Match each case to its main job.",
      pairs: [
        ["nominativ", "the subject"],
        ["akuzativ", "the direct object"],
        ["dativ", "to or for someone"],
        ["lokativ", "where, about what"],
        ["instrumental", "with, by means of"],
      ],
    },
    {
      t: "build", en: "We are talking about a friend.", a: "(Mi) govorimo o prijatelju", extra: ["prijatelja", "prijateljem"],
      why: "o is always followed by the locative.",
    },
    {
      t: "build", en: "This is my friend's house.", a: "Ovo je kuća mog prijatelja", extra: ["prijatelj", "prijatelju"],
      why: "Possession is shown by the genitive: mog prijatelja.",
    },
    {
      t: "translate", to: "bs", q: "I see a book.", a: ["(Ja) vidim knjigu"],
      why: "Direct object: knjiga → knjigu.",
    },
    {
      t: "translate", to: "bs", q: "I am writing to a friend.", a: ["(Ja) pišem [prijatelju|prijateljici]"],
      why: "The person you write to is in the dative.",
    },
    {
      t: "translate", to: "en", q: "Govorimo o knjizi.",
      a: ["[We are|We're] [talking|speaking] about [the|a] book", "We [talk|speak] about [the|a] book"],
    },
    {
      t: "translate", to: "en", q: "Idem u kino s prijateljem.",
      a: ["[I am going|I'm going|I go] to the [cinema|movies|movie theater|movie theatre] with [a|my] friend"],
    },
  ],
};
