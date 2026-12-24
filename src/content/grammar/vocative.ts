import type { GrammarTopic } from "@/lib/types";

export const vocative: GrammarTopic = {
  id: "vocative",
  title: "Vocative: calling someone",
  bsTitle: "Vokativ",
  level: "A2",
  group: "Nouns & cases",
  summary: "Address people correctly in greetings, letters and everyday speech.",
  blocks: [
    {
      k: "p",
      text: "The vocative is the form you use when you speak **to** someone rather than about them. It stands outside the sentence, set off by a comma. You will need it mostly for people, titles and family words.",
    },
    {
      k: "examples",
      items: [
        { bs: "*Brate*, gdje si?", en: "Brother, where are you?" },
        { bs: "Dobar dan, *gospodine*!", en: "Good day, sir!" },
        { bs: "Hvala, *profesore*.", en: "Thank you, professor." },
        { bs: "*Mama*, gdje je moja torba?", en: "Mum, where is my bag?" },
      ],
    },
    { k: "h", text: "Masculine: -e or -u" },
    {
      k: "table",
      head: ["Ending", "When", "Examples"],
      bsCols: [2],
      rows: [
        ["-e", "Most masculine nouns", "brat → brat*e*, sin → sin*e*, gospodin → gospodin*e*, profesor → profesor*e*, doktor → doktor*e*"],
        ["-u", "After a soft consonant (lj, nj, j, č, ć, š, ž, đ)", "prijatelj → prijatelj*u*, učitelj → učitelj*u*, muž → muž*u*"],
        ["-e with a sound change", "k → č, g → ž, c → č", "čovjek → čovje*če*, drug → dru*že*, Bog → Bo*že*, otac → o*če*"],
      ],
    },
    {
      k: "tip",
      title: "You already hear these",
      text: "Several vocatives live on as everyday exclamations: {Bože!} (God!), {čovječe!} (man!) and {brate}, which friends use much like English **bro**.",
    },
    { k: "decl", noun: "učenik" },
    { k: "h", text: "Feminine: -o, -e or no change" },
    {
      k: "table",
      head: ["Ending", "When", "Examples"],
      bsCols: [2],
      rows: [
        ["-o", "Most nouns in -a", "sestra → sestr*o*, žena → žen*o*, gospođa → gospođ*o*, djevojka → djevojk*o*"],
        ["-e", "Nouns in -ica", "učiteljica → učiteljic*e*, profesorica → profesoric*e*, gospođica → gospođic*e*"],
        ["No change", "Mama, nana and most names", "mama, nana, Amra, Lejla"],
      ],
    },
    { k: "h", text: "Names" },
    {
      k: "p",
      text: "In everyday Bosnian most first names stay as they are: {Amra!}, {Lejla!}, {Mustafa!}. Men's names that end in a consonant often take {-e}: {Emire!}, {Adnane!}, {Harise!}, though the plain form {Emir!} is common too. Women's names in {-ica} take {-e}: {Milica → Milice}.",
    },
    { k: "h", text: "Plural and neuter" },
    {
      k: "p",
      text: "In the plural and for neuter nouns the vocative is the same as the nominative: {Prijatelji!}, {Studenti!}, {Dijete!}. Two set forms are worth knowing: {djeco} (children!) and {gospodo} (gentlemen!), as in {Dame i gospodo!}.",
    },
    { k: "h", text: "In letters and greetings" },
    {
      k: "examples",
      items: [
        { bs: "Dragi *prijatelju*,", en: "Dear friend," },
        { bs: "Draga *sestro*,", en: "Dear sister," },
        { bs: "Poštovani *gospodine*,", en: "Dear Sir," },
        { bs: "Poštovana *gospođo* Begić,", en: "Dear Mrs Begić," },
        { bs: "Dame i *gospodo*!", en: "Ladies and gentlemen!" },
      ],
    },
    {
      k: "tip",
      title: "If in doubt",
      text: "With titles, always use the vocative: {gospodine}, {gospođo}, {profesore}, {doktore}. With first names, the plain form is never rude.",
    },
  ],
  exercises: [
    {
      t: "choice", q: "Greet a man politely.", bs: "Dobar dan, ___!",
      options: ["gospodin", "gospodine", "gospodina", "gospodinu"], a: 1,
      why: "Most masculine nouns take -e in the vocative.",
    },
    {
      t: "choice", q: "Thank your teacher, a woman.", bs: "Hvala, ___!",
      options: ["učiteljica", "učiteljice", "učiteljicu", "učiteljici"], a: 1,
      why: "Nouns in -ica take -e: učiteljice.",
    },
    {
      t: "choice", q: "Which is the vocative of prijatelj?",
      options: ["prijatelje", "prijatelju", "prijatelja", "prijateljem"], a: 1,
      why: "After the soft consonant lj the vocative ends in -u.",
    },
    {
      t: "fill", s: "___, gdje si?", hint: "brat", a: ["Brate"], en: "Brother, where are you?",
      why: "brat → brate.",
    },
    {
      t: "fill", s: "Hvala, ___.", hint: "profesor", a: ["profesore"], en: "Thank you, professor.",
      why: "Titles take the vocative: profesore.",
    },
    {
      t: "fill", s: "Draga ___, kako si?", hint: "sestra", a: ["sestro"], en: "Dear sister, how are you?",
      why: "Feminine -a becomes -o: sestro.",
    },
    {
      t: "fill", s: "Dobar dan, ___ Begić.", hint: "gospođa", a: ["gospođo"], en: "Good day, Mrs Begić.",
      why: "gospođa → gospođo. The surname does not change.",
    },
    {
      t: "fill", s: "___, šta radiš?", hint: "čovjek", a: ["Čovječe"], en: "Man, what are you doing?",
      why: "k becomes č before -e: čovječe.",
    },
    {
      t: "fill", s: "Dragi ___, hvala ti.", hint: "prijatelj", a: ["prijatelju"], en: "Dear friend, thank you.",
      why: "Soft consonant: -u.",
    },
    {
      t: "build", en: "Good day, sir!", a: "[Dobar dan gospodine|Gospodine dobar dan]", extra: ["gospodin", "gospodina"],
      why: "gospodin → gospodine.",
    },
    {
      t: "build", en: "Son, where is your book?", a: "[Sine gdje je tvoja knjiga|Gdje je tvoja knjiga sine]", extra: ["sin", "sina"],
      why: "sin → sine.",
    },
    {
      t: "build", en: "Thank you kindly, doctor.", a: "[Hvala lijepo doktore|Doktore hvala lijepo]", extra: ["doktor", "doktora"],
      why: "doktor → doktore.",
    },
    {
      t: "translate", to: "bs", q: "Mum, where are you?", a: ["Mama, gdje si", "Gdje si, mama"],
      why: "mama does not change.",
    },
    {
      t: "translate", to: "bs", q: "Brother, I am here.", a: ["Brate, [ovdje|tu] sam", "Brate, ja sam [ovdje|tu]"],
    },
    {
      t: "translate", to: "en", q: "Djeco, gdje ste?",
      a: ["[Children|Kids], where are you"],
    },
    {
      t: "match", q: "Match each call to its meaning.",
      pairs: [["brate", "brother!"], ["sestro", "sister!"], ["oče", "father!"], ["sine", "son!"], ["gospođo", "madam!"], ["prijatelju", "friend!"]],
    },
  ],
};
