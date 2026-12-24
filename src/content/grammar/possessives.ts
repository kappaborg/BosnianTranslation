import type { GrammarTopic } from "@/lib/types";

export const possessives: GrammarTopic = {
  id: "possessives",
  title: "Possessives: my, your, their",
  bsTitle: "Prisvojne zamjenice",
  level: "A1",
  group: "Describing",
  summary: "Say what belongs to whom: my brother, your coffee, their house.",
  blocks: [
    {
      k: "p",
      text: "Possessives behave like adjectives. They take their ending from the thing that is owned, not from the owner. Anyone, man or woman, says {moj brat} and {moja sestra}.",
    },
    {
      k: "table",
      caption: "Singular",
      head: ["Owner", "Masculine", "Feminine", "Neuter"],
      bsCols: [1, 2, 3],
      rows: [
        ["my", "moj", "moj*a*", "moj*e*"],
        ["your (ti)", "tvoj", "tvoj*a*", "tvoj*e*"],
        ["his, its", "njegov", "njegov*a*", "njegov*o*"],
        ["her", "njen", "njen*a*", "njen*o*"],
        ["our", "naš", "naš*a*", "naš*e*"],
        ["your (vi)", "vaš", "vaš*a*", "vaš*e*"],
        ["their", "njihov", "njihov*a*", "njihov*o*"],
      ],
    },
    {
      k: "tip",
      title: "Neuter -e or -o?",
      text: "After the soft consonants j and š the neuter ends in {-e}: {moje}, {tvoje}, {naše}, {vaše}. The others take {-o}: {njegovo}, {njeno}, {njihovo}.",
    },
    {
      k: "p",
      text: "In {njegova sestra} (his sister) the stem {njegov-} tells you the owner is a man, and the ending {-a} is there because {sestra} is feminine. For **her** you will also meet {njezin}, which means the same as {njen}.",
    },
    {
      k: "examples",
      items: [
        { bs: "Ovo je *moj* brat.", en: "This is my brother." },
        { bs: "*Tvoja* kafa je hladna.", en: "Your coffee is cold." },
        { bs: "*Njegovo* ime je Emir.", en: "His name is Emir." },
        { bs: "*Njena* majka je doktorica.", en: "Her mother is a doctor." },
        { bs: "*Naš* grad je lijep.", en: "Our city is beautiful." },
        { bs: "Gdje je *vaš* hotel?", en: "Where is your hotel?" },
        { bs: "*Njihova* kuća je velika.", en: "Their house is big." },
      ],
    },
    { k: "h", text: "Plural" },
    {
      k: "p",
      text: "When more than one thing is owned, the possessive takes the plural adjective endings {-i}, {-e}, {-a}.",
    },
    {
      k: "table",
      caption: "Plural",
      head: ["Owner", "Masculine", "Feminine", "Neuter"],
      bsCols: [1, 2, 3],
      rows: [
        ["my", "moj*i* prijatelji", "moj*e* sestre", "moj*a* pisma"],
        ["your (ti)", "tvoj*i* prijatelji", "tvoj*e* sestre", "tvoj*a* pisma"],
        ["his, its", "njegov*i* prijatelji", "njegov*e* sestre", "njegov*a* pisma"],
        ["her", "njen*i* prijatelji", "njen*e* sestre", "njen*a* pisma"],
        ["our", "naš*i* prijatelji", "naš*e* sestre", "naš*a* pisma"],
        ["your (vi)", "vaš*i* prijatelji", "vaš*e* sestre", "vaš*a* pisma"],
        ["their", "njihov*i* prijatelji", "njihov*e* sestre", "njihov*a* pisma"],
      ],
    },
    { k: "h", text: "Whose?" },
    {
      k: "p",
      text: "The question word {čiji} (whose) agrees with the thing as well: {Čiji je ovo auto?}, {Čija je ovo knjiga?}, {Čije je ovo dijete?} A one-word answer agrees too: {Moj.}, {Moja.}, {Moje.}",
    },
    {
      k: "tip",
      title: "Emir's and Amra's",
      text: "Names form possessives of their own. Names ending in a consonant add {-ov}: {Emirov auto}, {Emirova kuća}. Names in -a swap it for {-in}: {Amrin brat}, {Amrina knjiga}.",
    },
    { k: "h", text: "As an object" },
    {
      k: "p",
      text: "When the noun is the object of the verb, the possessive changes with it, exactly as adjectives do. Feminine {-a} becomes {-u}; with masculine people and animals you get {mog}, {tvog}, {našeg}; everything else stays the same.",
    },
    {
      k: "table",
      head: ["Subject", "Object", "Meaning"],
      bsCols: [0, 1],
      rows: [
        ["moja sestra", "Vidim moj*u* sestr*u*.", "I see my sister."],
        ["tvoj brat", "Poznajem tv*og* brat*a*.", "I know your brother."],
        ["naš grad", "Volim naš grad.", "I love our city."],
        ["njeno pismo", "Čitam njeno pismo.", "I am reading her letter."],
      ],
    },
    { k: "h", text: "Svoj: one's own" },
    {
      k: "p",
      text: "When the owner is the subject of the sentence, Bosnian prefers {svoj} for every person: {Volim svoju sestru} (I love my sister), {Volimo svoj grad} (we love our city). In the third person it removes a doubt: {Emir voli svoju sestru} is his own sister, while {Emir voli njegovu sestru} is some other man's sister.",
    },
  ],
  exercises: [
    {
      t: "choice", q: "Choose the form of my that agrees with {sestra}.", bs: "Ovo je ___ sestra.",
      options: ["moj", "moja", "moje", "moji"], a: 1,
      why: "{sestra} is feminine: moja.",
    },
    {
      t: "choice", q: "Choose the form of your that agrees with {pismo}.", bs: "Gdje je ___ pismo?",
      options: ["tvoj", "tvoja", "tvoje", "tvoji"], a: 2,
      why: "{pismo} is neuter, and after j the neuter ending is -e: tvoje.",
    },
    {
      t: "fill", s: "___ ime je Lejla.", hint: "njen", a: ["Njeno", "Njezino"], en: "Her name is Lejla.",
      why: "{ime} is neuter: njeno.",
    },
    {
      t: "fill", s: "To su ___ prijatelji.", hint: "moj", a: ["moji"], en: "Those are my friends.",
      why: "Masculine plural: moji prijatelji.",
    },
    {
      t: "fill", s: "___ je ovo knjiga?", hint: "čiji", a: ["Čija"], en: "Whose book is this?",
      why: "{čiji} agrees with {knjiga}, which is feminine: čija.",
    },
    {
      t: "fill", s: "Vidim ___ sestru.", hint: "tvoj", a: ["tvoju"], en: "I see your sister.",
      why: "Feminine object: tvoja sestra → tvoju sestru.",
    },
    {
      t: "choice", q: "Emir loves his own sister. Which word fits?", bs: "Emir voli ___ sestru.",
      options: ["njegovu", "svoja", "svoju", "njen"], a: 2,
      why: "The owner is the subject, so use {svoj}, here in the feminine object form: svoju.",
    },
    {
      t: "choice", q: "Choose the form of whose that agrees with {auto}.", bs: "___ je ovo auto?",
      options: ["Čiji", "Čija", "Čije"], a: 0,
      why: "{auto} is masculine: čiji.",
    },
    {
      t: "build", en: "My brother lives in Tuzla.", a: "Moj brat živi u Tuzli", extra: ["Moja", "živim"],
      why: "{brat} is masculine: moj.",
    },
    {
      t: "build", en: "Where is your hotel?", a: "Gdje je vaš hotel", extra: ["vaša", "su"],
      why: "{hotel} is masculine: vaš.",
    },
    {
      t: "build", en: "Their house is big.", a: "[Njihova kuća je velika|Njihova je kuća velika]", extra: ["Njihov", "veliko"],
      why: "{kuća} is feminine: njihova, velika.",
    },
    {
      t: "translate", to: "bs", q: "This is my mother.",
      a: ["Ovo je moja [majka|mama|mati]"],
    },
    {
      t: "translate", to: "bs", q: "Our city is beautiful.",
      a: ["Naš grad je lijep", "Naš je grad lijep"],
    },
    {
      t: "translate", to: "en", q: "Tvoja kafa je hladna.",
      a: ["Your coffee is cold"],
    },
    {
      t: "translate", to: "en", q: "Čija je ovo knjiga?",
      a: ["Whose book is this", "Whose is this book"],
    },
    {
      t: "match", q: "Match the possessives.",
      pairs: [["moj", "my"], ["tvoj", "your (one person)"], ["njegov", "his"], ["njen", "her"], ["naš", "our"], ["njihov", "their"]],
    },
  ],
};
