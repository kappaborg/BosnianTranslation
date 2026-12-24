import type { GrammarTopic } from "@/lib/types";

export const reflexiveVerbs: GrammarTopic = {
  id: "reflexive-verbs",
  title: "Reflexive verbs with se",
  bsTitle: "Povratni glagoli",
  level: "A2",
  group: "Verbs & tenses",
  summary: "Use verbs that come with se, such as zvati se and vratiti se, and put se in the right place.",
  blocks: [
    {
      k: "p",
      text: "Many Bosnian verbs travel with the little word {se}. Sometimes it means **oneself**: {prati se} is to wash oneself. More often it is simply part of the verb and has no English equivalent: {smijati se} is to laugh. The good news: {se} is the same for every person.",
    },
    { k: "conj", verb: "zvati se", tense: "present" },
    {
      k: "table",
      caption: "Reflexive verbs you will use every day",
      head: ["Infinitive", "I-form", "Meaning"],
      bsCols: [0, 1],
      rows: [
        ["zvati se", "zovem se", "to be called"],
        ["buditi se", "budim se", "to wake up"],
        ["vratiti se", "vratim se", "to return, to come back"],
        ["odmarati se", "odmaram se", "to rest"],
        ["smijati se", "smijem se", "to laugh"],
        ["igrati se", "igram se", "to play"],
        ["nadati se", "nadam se", "to hope"],
        ["sjećati se", "sjećam se", "to remember"],
        ["bojati se", "bojim se", "to be afraid"],
        ["sviđati se", "sviđa mi se", "to appeal to: I like it"],
      ],
    },
    { k: "h", text: "Where se goes" },
    {
      k: "p",
      text: "{Se} is a short, unstressed word. It never opens a sentence; it takes the second place, after the first word or phrase. Start with the verb and {se} follows it. Start with anything else and {se} jumps in front of the verb.",
    },
    {
      k: "examples",
      items: [
        { bs: "Zovem *se* Amra.", en: "My name is Amra.", note: "verb first" },
        { bs: "Ja *se* zovem Amra.", en: "My name is Amra.", note: "pronoun first" },
        { bs: "Kako *se* zoveš?", en: "What is your name?" },
        { bs: "Danas *se* odmaramo.", en: "We are resting today." },
        { bs: "Ne sjećam *se*.", en: "I do not remember.", note: "ne + verb counts as one unit" },
      ],
    },
    { k: "h", text: "With and without se" },
    {
      k: "p",
      text: "Many verbs exist in both versions, and {se} changes the meaning. Without it, the action goes to someone or something else.",
    },
    {
      k: "table",
      head: ["Without se", "With se"],
      bsCols: [0, 1],
      rows: [
        ["*Vratio sam* knjigu. (I returned the book.)", "*Vratio sam se*. (I came back.)"],
        ["*Zovem* brata. (I am calling my brother.)", "*Zovem se* Emir. (My name is Emir.)"],
        ["*Budim* djecu. (I am waking the children.)", "*Budim se* u sedam. (I wake up at seven.)"],
        ["*Igram* fudbal. (I play football.)", "Djeca *se igraju*. (The children are playing.)"],
      ],
    },
    { k: "h", text: "Past and future" },
    {
      k: "p",
      text: "In the past, {se} follows the short verb: {Vratio sam se}, {Ja sam se vratio}. In the he/she/it form, {je} drops out: {Vratio se}, {Ona se vratila}. In the future, {se} follows {ću, ćeš, će…}: {Vratit ću se}, {Ja ću se vratiti}.",
    },
    {
      k: "table",
      head: ["", "Verb first", "Pronoun first"],
      bsCols: [1, 2],
      rows: [
        ["Present", "Vraćam *se*.", "Ja *se* vraćam."],
        ["Past", "Vratio *sam se*.", "Ja *sam se* vratio."],
        ["Past, he or she", "Vratila *se*.", "Ona *se* vratila."],
        ["Future", "Vratit *ću se*.", "Ja *ću se* vratiti."],
      ],
    },
    { k: "h", text: "Sviđati se: to like" },
    {
      k: "p",
      text: "{Sviđati se} works the other way round from English. The thing you like is the subject, and the person who likes it is in the dative ({mi, ti, mu, joj, nam, vam, im}): {Sviđa mi se ovaj grad} is literally **this city appeals to me**. For several things the verb is plural: {Sviđaju mi se ove pjesme}.",
    },
    {
      k: "tip",
      title: "Verbs that take the genitive",
      text: "{Sjećati se} and {bojati se} are followed by the genitive: {Sjećam se Sarajeva} (I remember Sarajevo), {Bojim se pasa} (I am afraid of dogs).",
    },
  ],
  exercises: [
    {
      t: "choice", q: "Which sentence has the correct word order?",
      options: ["Zovem se Emir.", "Se zovem Emir.", "Zovem Emir se."], a: 0,
      why: "se never comes first; it follows the first word.",
    },
    {
      t: "choice", q: "Choose the missing word.", bs: "Kako ___ zoveš?",
      options: ["se", "si", "je", "sam"], a: 0,
      why: "zvati se is reflexive, and se is the same for every person.",
    },
    {
      t: "choice", q: "Which sentence means “He came back”?",
      options: ["On se vratio.", "On se je vratio.", "On je vratio se.", "On vratio se."], a: 0,
      why: "In the he/she/it form, je drops out next to se.",
    },
    {
      t: "fill", s: "Ja ___ budim u sedam.", hint: "buditi se", a: ["se"], en: "I wake up at seven.",
      why: "After the pronoun, se takes the second place.",
    },
    {
      t: "fill", s: "Djeca se ___ u dvorištu.", hint: "igrati se", a: ["igraju"], en: "The children are playing in the yard.",
      why: "igrati se → igram se; the they-form is igraju se.",
    },
    {
      t: "fill", s: "Vratit ___ se sutra.", hint: "short verb for ja", a: ["ću"], en: "I will come back tomorrow.",
      why: "Future: Vratit ću se, with se after ću.",
    },
    {
      t: "build", en: "My name is Lejla.", a: "Zovem se Lejla", extra: ["sam", "je"],
      why: "Verb first, then se: Zovem se.",
    },
    {
      t: "build", en: "We are resting today.", a: "[Danas se odmaramo|Odmaramo se danas]", extra: ["smo", "odmaram"],
      why: "se is always the second element.",
    },
    {
      t: "build", en: "They came back from Mostar.", a: "[Vratili su se iz Mostara|Iz Mostara su se vratili]", extra: ["je", "vratio"],
      why: "In the plural the short verb stays: su se.",
    },
    {
      t: "build", en: "I like this city.", a: "[Sviđa mi se ovaj grad|Ovaj grad mi se sviđa]", extra: ["me", "sviđam"],
      why: "The city is the subject; the person is dative mi, followed by se.",
    },
    {
      t: "translate", to: "bs", q: "What is your name?",
      a: ["Kako se zoveš", "Kako se zovete", "Kako se ti zoveš", "Kako se vi zovete", "Kako [ti|vam] je ime"],
      why: "After the question word, se comes second.",
    },
    {
      t: "translate", to: "bs", q: "I wake up early.",
      a: ["Budim se rano", "Ja se budim rano", "Rano se budim", "Ja se rano budim"],
    },
    {
      t: "translate", to: "bs", q: "We will come back tomorrow.",
      a: ["Vratit ćemo se sutra", "Mi ćemo se vratiti sutra", "Sutra ćemo se vratiti", "Mi ćemo se sutra vratiti"],
      why: "se follows the short verb ćemo.",
    },
    {
      t: "translate", to: "en", q: "Nadam se.",
      a: ["I hope so", "I hope", "I am hoping"],
    },
    {
      t: "translate", to: "en", q: "Zašto se smiješ?",
      a: ["Why are you laughing", "Why do you laugh"],
    },
    {
      t: "match", q: "Match each verb to its meaning.",
      pairs: [["budim se", "I wake up"], ["smijem se", "I laugh"], ["nadam se", "I hope"], ["bojim se", "I am afraid"], ["sjećam se", "I remember"]],
    },
  ],
};
