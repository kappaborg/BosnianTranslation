import type { GrammarTopic } from "@/lib/types";

export const dative: GrammarTopic = {
  id: "dative",
  title: "Dative: to and for someone",
  bsTitle: "Dativ",
  level: "A2",
  group: "Nouns & cases",
  summary: "Say who you give, write and help to, and use the everyday phrases for liking and feeling.",
  blocks: [
    {
      k: "p",
      text: "The dative names the **receiver**: the person something is given, said, written or done for. English uses **to**, **for** or just word order (I gave **my sister** a book). Bosnian uses an ending.",
    },
    {
      k: "examples",
      items: [
        { bs: "Dajem knjigu *sestri*.", en: "I am giving the book to my sister." },
        { bs: "Pišem pismo *bratu*.", en: "I am writing a letter to my brother." },
        { bs: "Kupujem poklon *majci*.", en: "I am buying a present for my mother." },
      ],
    },
    { k: "h", text: "Endings" },
    {
      k: "table",
      head: ["Noun type", "Nominative", "Dative", "Ending"],
      bsCols: [1, 2],
      rows: [
        ["Masculine and neuter", "brat, prijatelj, dijete", "brat*u*, prijatelj*u*, djetet*u*", "-u"],
        ["Feminine in -a", "sestra, žena, Amra", "sestr*i*, žen*i*, Amr*i*", "-i"],
        ["Feminine in -ka, -ga", "majka, djevojka, knjiga", "maj*ci*, djevoj*ci*, knji*zi*", "-i, with k → c, g → z"],
        ["Plural, masculine and neuter", "prijatelji, učenici", "prijatelj*ima*, učenic*ima*", "-ima"],
        ["Plural, feminine", "sestre, žene", "sestr*ama*, žen*ama*", "-ama"],
      ],
    },
    {
      k: "tip",
      title: "Two cases for the price of one",
      text: "The dative and the locative always have the same form. Once you know {sestri} and {bratu}, you know both.",
    },
    { k: "decl", noun: "majka" },
    { k: "h", text: "Verbs that ask for the dative" },
    {
      k: "table",
      head: ["Verb", "Meaning", "Example"],
      bsCols: [0, 2],
      rows: [
        ["dati, davati", "to give", "Dajem ključ *bratu*."],
        ["pisati", "to write to", "Pišem *sestri*."],
        ["kazati, reći", "to say to, to tell", "Šta kažeš *Emiru*?"],
        ["pomoći, pomagati", "to help", "Pomažem *majci*."],
        ["vjerovati", "to believe", "Vjerujem *prijatelju*."],
        ["zahvaliti, zahvaljivati", "to thank", "Zahvaljujem *profesoru*."],
      ],
    },
    {
      k: "tip",
      title: "Not what English does",
      text: "In English you help **someone** and believe **someone**, with a plain object. In Bosnian you help and believe **to** someone: {Pomažem majci}, never the accusative.",
    },
    { k: "h", text: "Short pronouns: mi, ti, mu" },
    {
      k: "table",
      head: ["Person", "Full form", "Short form", "Example"],
      bsCols: [0, 1, 2, 3],
      rows: [
        ["ja", "meni", "mi", "Emir *mi* piše."],
        ["ti", "tebi", "ti", "Pišem *ti* pismo."],
        ["on, ono", "njemu", "mu", "Dajem *mu* knjigu."],
        ["ona", "njoj", "joj", "Pomažem *joj*."],
        ["mi", "nama", "nam", "Amra *nam* kuha kafu."],
        ["vi", "vama", "vam", "Hvala *vam*!"],
        ["oni, one, ona", "njima", "im", "Pišem *im* svaki dan."],
      ],
    },
    {
      k: "p",
      text: "The short forms are the normal ones. They cannot start a sentence and like to sit in second place. Use the full forms for emphasis and after a preposition: {Meni, ne tebi} (to me, not to you), {prema meni} (towards me).",
    },
    { k: "h", text: "How you feel and what you like" },
    {
      k: "p",
      text: "Bosnian expresses feelings and likings with a dative person. {Hladno mi je} is literally **it is cold to me**, and {Sviđa mi se Sarajevo} is **Sarajevo is pleasing to me**.",
    },
    {
      k: "examples",
      items: [
        { bs: "Hladno *mi* je.", en: "I am cold." },
        { bs: "Kako *ti* je?", en: "How are you feeling?" },
        { bs: "Sviđa *mi* se Sarajevo.", en: "I like Sarajevo." },
        { bs: "Da li *ti* se sviđa film?", en: "Do you like the film?" },
        { bs: "Dosadno *nam* je.", en: "We are bored." },
        { bs: "Treba *mi* kafa.", en: "I need a coffee." },
        { bs: "Drago *mi* je.", en: "Nice to meet you.", note: "literally: it is dear to me" },
      ],
    },
    { k: "h", text: "Prepositions" },
    {
      k: "p",
      text: "Very few prepositions take the dative. The one you need is {prema} (towards): {Idemo prema rijeci}. You will also meet {k} or {ka} (to, towards) in writing: {ka gradu}.",
    },
  ],
  exercises: [
    {
      t: "match", q: "Match each short pronoun to its meaning.",
      pairs: [["mi", "to me"], ["ti", "to you"], ["mu", "to him"], ["joj", "to her"], ["nam", "to us"], ["im", "to them"]],
    },
    {
      t: "choice", q: "I am helping my mother.", bs: "Pomažem ___.",
      options: ["majka", "majku", "majci", "majke"], a: 2,
      why: "pomagati takes the dative, and k becomes c before -i: majci.",
    },
    {
      t: "choice", q: "I am cold.", bs: "Hladno ___ je.",
      options: ["ja", "me", "mi", "mnom"], a: 2,
      why: "Feelings take a dative person: mi.",
    },
    {
      t: "fill", s: "Pišem pismo ___.", hint: "brat", a: ["bratu"], en: "I am writing a letter to my brother.",
      why: "Masculine nouns take -u in the dative.",
    },
    {
      t: "fill", s: "Kupujem poklon ___.", hint: "djevojka", a: ["djevojci"], en: "I am buying a present for my girlfriend.",
      why: "k → c before -i: djevojci.",
    },
    {
      t: "fill", s: "Vjerujem ___.", hint: "Amra", a: ["Amri"], en: "I believe Amra.",
      why: "vjerovati takes the dative; names decline too.",
    },
    {
      t: "fill", s: "Sviđa ___ se ovaj grad.", hint: "ja", a: ["mi"], en: "I like this city.",
      why: "The person who likes something is a short dative pronoun: mi.",
    },
    {
      t: "fill", s: "Dajem ___ knjigu.", hint: "on", a: ["mu", "njemu"], en: "I am giving him a book.",
      why: "The short dative of on is mu.",
    },
    {
      t: "fill", s: "Idemo prema ___.", hint: "rijeka", a: ["rijeci"], en: "We are walking towards the river.",
      why: "prema takes the dative: rijeka → rijeci.",
    },
    {
      t: "fill", s: "Nastavnik pomaže ___.", hint: "učenik, plural", a: ["učenicima"], en: "The teacher helps the pupils.",
      why: "Dative plural: -ima, with k → c.",
    },
    {
      t: "build", en: "I am giving the book to my sister.", a: "(Ja) dajem [knjigu sestri|sestri knjigu]", extra: ["sestru", "knjiga"],
      why: "The thing given is accusative (knjigu), the receiver dative (sestri).",
    },
    {
      t: "build", en: "I like Sarajevo.", a: "[Sviđa mi se Sarajevo|Sarajevo mi se sviđa]", extra: ["me", "ja"],
      why: "sviđati se works backwards: Sarajevo is the subject, and you are in the dative.",
    },
    {
      t: "build", en: "We are helping friends.", a: "(Mi) pomažemo prijateljima", extra: ["prijatelje", "prijatelji"],
      why: "pomagati takes the dative: prijateljima.",
    },
    {
      t: "translate", to: "bs", q: "I am cold.", a: ["Hladno mi je", "Meni je hladno", "Zima mi je"],
    },
    {
      t: "translate", to: "bs", q: "I am helping my brother.", a: ["(Ja) pomažem bratu", "(Ja) pomažem [svom|svome|mom|mome] bratu"],
      why: "pomagati + dative: bratu.",
    },
    {
      t: "translate", to: "en", q: "Dajem mu knjigu.",
      a: ["[I am giving|I'm giving|I give] him [a|the] book", "[I am giving|I'm giving|I give] [a|the] book to him"],
    },
  ],
};
