import type { Level } from "@/lib/types";

export interface WritingPrompt {
  id: string;
  level: Level;
  title: string;
  task: string;
  /** Grammar the task is designed to exercise, with a link target. */
  focus: { label: string; topic: string };
  /** Words and chunks to lean on. */
  useful: string[];
  model: { bs: string; en: string };
  /** Questions to check your own text against. */
  checklist: string[];
}

export const writingPrompts: WritingPrompt[] = [
  {
    id: "introduce-yourself",
    level: "A1",
    title: "Introduce yourself",
    task: "Write four sentences: your name, where you are from, where you live and what you do.",
    focus: { label: "biti and the present tense", topic: "pronouns-biti" },
    useful: ["Zovem se…", "Ja sam iz…", "Živim u…", "Radim kao…", "Student sam. / Studentica sam."],
    model: {
      bs: "Zdravo! Zovem se Amra. Ja sam iz Bosne i Hercegovine. Živim u Sarajevu. Studentica sam i učim engleski jezik.",
      en: "Hello! My name is Amra. I am from Bosnia and Herzegovina. I live in Sarajevo. I am a student and I am learning English.",
    },
    checklist: [
      "After iz, is the place in the genitive (iz Bosne, iz Turske, iz Londona)?",
      "After u for where you live, is the place in the locative (u Sarajevu, u Londonu)?",
      "Is sam in second position, never first?",
    ],
  },
  {
    id: "my-family",
    level: "A1",
    title: "My family",
    task: "Describe your family in four or five sentences. Say who you have, what they are called and how old they are.",
    focus: { label: "possessives and the accusative", topic: "possessives" },
    useful: ["Imam…", "moj brat, moja sestra", "zove se…", "ima … godina", "jednog brata, jednu sestru"],
    model: {
      bs: "Imam malu porodicu. Moj otac se zove Haris, a moja majka se zove Selma. Imam jednog brata. On se zove Emir i ima deset godina.",
      en: "I have a small family. My father's name is Haris and my mother's name is Selma. I have one brother. His name is Emir and he is ten years old.",
    },
    checklist: [
      "After imam, are the people in the accusative (brata, sestru)?",
      "Do moj, moja, moje match the gender of each noun?",
      "Is se in second position (Moj otac se zove…)?",
    ],
  },
  {
    id: "my-day",
    level: "A1",
    title: "A normal day",
    task: "Write five sentences about what you do on an ordinary day, from morning to evening.",
    focus: { label: "the present tense", topic: "present-tense" },
    useful: ["svaki dan", "ustajem u … sati", "doručkujem", "idem na posao / u školu", "navečer", "onda"],
    model: {
      bs: "Svaki dan ustajem u sedam sati. Pijem kafu i doručkujem. Onda idem na posao. Navečer čitam knjigu ili gledam film.",
      en: "Every day I get up at seven o'clock. I drink coffee and have breakfast. Then I go to work. In the evening I read a book or watch a film.",
    },
    checklist: [
      "Does every verb end in -m for ja?",
      "Are the things you read, drink and watch in the accusative (kafu, knjigu)?",
      "Did you leave out ja where the verb ending already says it?",
    ],
  },
  {
    id: "last-weekend",
    level: "A2",
    title: "Last weekend",
    task: "Say what you did last weekend in five sentences. Include where you were, who with and what it was like.",
    focus: { label: "the past tense", topic: "past-tense" },
    useful: ["u subotu, u nedjelju", "bio sam / bila sam", "išli smo", "s prijateljima", "bilo je lijepo"],
    model: {
      bs: "U subotu sam bila u Mostaru s prijateljima. Šetali smo po starom gradu i gledali Stari most. Jeli smo ćevape i pili kafu. Bilo je lijepo, ali vruće.",
      en: "On Saturday I was in Mostar with friends. We walked around the old town and looked at the Old Bridge. We ate ćevapi and drank coffee. It was nice, but hot.",
    },
    checklist: [
      "Does each participle agree with its subject (bio or bila, išli or išle)?",
      "Is sam, si, je, smo, ste, su the second element of each clause?",
      "Did you use bilo je (neuter) for what it was like?",
    ],
  },
  {
    id: "next-summer",
    level: "A2",
    title: "Plans for next summer",
    task: "Write four or five sentences about what you will do next summer.",
    focus: { label: "the future tense", topic: "future-tense" },
    useful: ["sljedećeg ljeta", "putovat ću", "prvo…, a onda…", "ostat ću", "nadam se da će…"],
    model: {
      bs: "Sljedećeg ljeta ću putovati u Bosnu. Prvo ću posjetiti Sarajevo, a onda ću ići u Mostar i Jajce. Ostat ću dvije sedmice. Nadam se da će vrijeme biti lijepo.",
      en: "Next summer I will travel to Bosnia. First I will visit Sarajevo, and then I will go to Mostar and Jajce. I will stay for two weeks. I hope the weather will be nice.",
    },
    checklist: [
      "When the verb comes first, did you write it as two words without the final i (Ostat ću)?",
      "Is the main verb always in the infinitive after ću, ćeš, će?",
      "After u for a destination, is the place in the accusative (u Bosnu, u Mostar)?",
    ],
  },
  {
    id: "at-the-market",
    level: "A2",
    title: "A short dialogue at the market",
    task: "Write a dialogue of six lines between a customer and a seller. Ask the price, say how much you want, and finish politely.",
    focus: { label: "numbers and the genitive", topic: "genitive" },
    useful: ["Koliko košta…? / Koliko koštaju…?", "Dajte mi…, molim vas.", "kilogram, pola kilograma", "Izvolite.", "To je sve."],
    model: {
      bs: "— Dobar dan! Koliko koštaju jabuke?\n— Dvije marke kilogram.\n— Dajte mi dva kilograma, molim vas.\n— Izvolite. Još nešto?\n— Ne, hvala. To je sve.\n— Hvala i prijatno!",
      en: "— Good day! How much are the apples?\n— Two marks a kilo.\n— Give me two kilos, please.\n— Here you are. Anything else?\n— No, thank you. That is all.\n— Thank you and goodbye!",
    },
    checklist: [
      "After dva, tri, četiri, is the noun in the genitive singular (dva kilograma)?",
      "Did you use the polite vi forms (dajte, izvolite)?",
      "Does koštaju (plural) or košta (singular) match what you are asking about?",
    ],
  },
  {
    id: "invitation",
    level: "B1",
    title: "Invite a friend",
    task: "Write a short message inviting a friend to something. Tell them when to come, suggest what you could do, and ask them to reply.",
    focus: { label: "the imperative and the conditional", topic: "conditional" },
    useful: ["dođi", "javi mi", "bilo bi lijepo da…", "mogli bismo…", "da li možeš"],
    model: {
      bs: "Draga Lejla, u petak slavim rođendan. Dođi kod mene oko osam sati! Bilo bi lijepo da dođe i tvoj brat. Mogli bismo poslije izaći u grad. Javi mi da li možeš doći.",
      en: "Dear Lejla, on Friday I am celebrating my birthday. Come to my place around eight o'clock! It would be nice if your brother came too. We could go out into town afterwards. Let me know whether you can come.",
    },
    checklist: [
      "Are your commands in the ti form for a friend (dođi, javi) rather than the vi form?",
      "Did you form the conditional with bih, bi, bismo plus the participle?",
      "After kod, is the pronoun or noun in the genitive (kod mene)?",
    ],
  },
  {
    id: "two-cities",
    level: "B1",
    title: "Compare two places",
    task: "Compare two towns or countries you know in five sentences. Say which is bigger, warmer, quieter, and which you prefer and when.",
    focus: { label: "comparison", topic: "comparison" },
    useful: ["veći od…", "manji, ljepši, topliji, mirniji", "ima više…", "naj-", "najviše volim…"],
    model: {
      bs: "Sarajevo je veće od Mostara, ali je Mostar topliji. U Sarajevu ima više muzeja i pozorišta. Mostar je manji i mirniji, a Stari most je najpoznatiji most u zemlji. Najviše volim Sarajevo zimi, a Mostar u proljeće.",
      en: "Sarajevo is bigger than Mostar, but Mostar is warmer. In Sarajevo there are more museums and theatres. Mostar is smaller and quieter, and the Old Bridge is the best-known bridge in the country. I like Sarajevo best in winter and Mostar in spring.",
    },
    checklist: [
      "Does each comparative agree with its noun (Sarajevo je veće, Mostar je topliji)?",
      "After od, is the second thing in the genitive (od Mostara)?",
      "After više, is the noun in the genitive plural (više muzeja)?",
    ],
  },
];
