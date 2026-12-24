import type { GrammarTopic } from "@/lib/types";

export const pastTense: GrammarTopic = {
  id: "past-tense",
  title: "Past tense",
  bsTitle: "Perfekt",
  level: "A2",
  group: "Verbs & tenses",
  summary: "Talk about what you did, where you were and what happened, as a man or as a woman.",
  blocks: [
    {
      k: "p",
      text: "Bosnian uses one past tense in everyday speech, the {perfekt}. {Radio sam} covers **I worked**, **I have worked** and **I was working**. It is built from two parts: the short present of {biti} (to be) and a form of the main verb called the participle.",
    },
    { k: "h", text: "The two parts" },
    {
      k: "table",
      head: ["Person", "biti", "A man says", "A woman says"],
      bsCols: [1, 2, 3],
      rows: [
        ["ja (I)", "sam", "ja *sam* radi*o*", "ja *sam* radi*la*"],
        ["ti (you)", "si", "ti *si* radi*o*", "ti *si* radi*la*"],
        ["on, ona, ono (he, she, it)", "je", "on *je* radi*o*", "ona *je* radi*la*, ono *je* radi*lo*"],
        ["mi (we)", "smo", "mi *smo* radi*li*", "mi *smo* radi*le*"],
        ["vi (you, plural or formal)", "ste", "vi *ste* radi*li*", "vi *ste* radi*le*"],
        ["oni, one, ona (they)", "su", "oni *su* radi*li*", "one *su* radi*le*, ona *su* radi*la*"],
      ],
    },
    {
      k: "tip",
      title: "The participle agrees with the subject",
      text: "The participle behaves like an adjective: it shows the gender and number of whoever did the action. Emir says {Radio sam}, Amra says {Radila sam}. A mixed group is masculine plural: {Emir i Amra su radili}. Formal {vi} is always masculine plural, even to one woman: {Gospođo, gdje ste bili?}",
    },
    { k: "h", text: "Making the participle" },
    {
      k: "p",
      text: "Take the infinitive, drop {-ti} and add the ending: {-o} (masculine), {-la} (feminine), {-lo} (neuter), and in the plural {-li}, {-le}, {-la}.",
    },
    {
      k: "table",
      head: ["Infinitive", "He", "She", "They"],
      bsCols: [0, 1, 2, 3],
      rows: [
        ["čita*ti*", "čita*o*", "čita*la*", "čita*li*"],
        ["govori*ti*", "govori*o*", "govori*la*", "govori*li*"],
        ["pi*ti*", "pi*o*", "pi*la*", "pi*li*"],
        ["putova*ti*", "putova*o*", "putova*la*", "putova*li*"],
        ["ima*ti*", "ima*o*", "ima*la*", "ima*li*"],
      ],
    },
    {
      k: "tip",
      title: "Verbs in -jeti",
      text: "Verbs ending in {-jeti} have {-io} in the masculine singular and keep {-je-} everywhere else: {vidjeti → vidio, vidjela, vidjeli}; {voljeti → volio, voljela, voljeli}; {živjeti → živio, živjela}; {razumjeti → razumio, razumjela}.",
    },
    { k: "h", text: "Participles to learn by heart" },
    {
      k: "table",
      head: ["Infinitive", "He", "She", "Meaning"],
      bsCols: [0, 1, 2],
      rows: [
        ["biti", "bio", "bila", "was"],
        ["ići", "išao", "išla", "went"],
        ["doći", "došao", "došla", "came"],
        ["naći", "našao", "našla", "found"],
        ["jesti", "jeo", "jela", "ate"],
        ["moći", "mogao", "mogla", "could"],
        ["htjeti", "htio", "htjela", "wanted"],
        ["reći", "rekao", "rekla", "said"],
      ],
    },
    { k: "conj", verb: "raditi", tense: "past" },
    { k: "conj", verb: "ići", tense: "past" },
    { k: "conj", verb: "biti", tense: "past" },
    { k: "h", text: "Word order: the short verb comes second" },
    {
      k: "p",
      text: "{Sam, si, je, smo, ste, su} are short, unstressed words. They can never open a sentence; they sit right after the first word or phrase. So when you leave out the pronoun, the participle moves to the front.",
    },
    {
      k: "examples",
      items: [
        { bs: "Ja *sam* radio.", en: "I worked.", note: "pronoun first" },
        { bs: "Radio *sam*.", en: "I worked.", note: "no pronoun: participle first" },
        { bs: "Jučer *sam* radio.", en: "I worked yesterday.", note: "time word first" },
        { bs: "Amra *je* bila kod kuće.", en: "Amra was at home." },
        { bs: "Prošle godine *smo* putovali u Tursku.", en: "Last year we travelled to Turkey." },
        { bs: "Šta *si* jela?", en: "What did you eat?", note: "to a woman" },
      ],
    },
    { k: "h", text: "Saying no and asking" },
    {
      k: "p",
      text: "For the negative, swap the short verb for {nisam, nisi, nije, nismo, niste, nisu}. These are full words and can start a sentence: {Nisam radio jučer}. For a yes/no question, use the long form of {biti} plus {li}, or start with {Da li}: {Jesi li radio?} and {Da li si radio?} mean the same. After a question word the short verb follows directly: {Šta si radio? Gdje ste bili?}",
    },
    {
      k: "table",
      head: ["Statement", "Negative", "Question"],
      bsCols: [0, 1, 2],
      rows: [
        ["Radio *sam*.", "*Nisam* radio.", "*Jesam li* radio?"],
        ["Radila *si*.", "*Nisi* radila.", "*Jesi li* radila?"],
        ["Radio *je*.", "*Nije* radio.", "*Je li* radio?"],
        ["Radili *smo*.", "*Nismo* radili.", "*Jesmo li* radili?"],
        ["Radili *ste*.", "*Niste* radili.", "*Jeste li* radili?"],
        ["Radile *su*.", "*Nisu* radile.", "*Jesu li* radile?"],
      ],
    },
    {
      k: "tip",
      title: "Verbs with se",
      text: "With a reflexive verb, {je} disappears in the he/she/it form: {Vratio se} (he came back), {Ona se vratila}. All other persons keep the short verb: {Vratio sam se}, {Vratili su se}.",
    },
    {
      k: "table",
      caption: "Time words for the past",
      head: ["Bosnian", "English"],
      bsCols: [0],
      rows: [
        ["jučer", "yesterday"],
        ["sinoć", "last night"],
        ["prekjučer", "the day before yesterday"],
        ["prošle sedmice", "last week"],
        ["prošle godine", "last year"],
        ["prije dva dana", "two days ago"],
      ],
    },
  ],
  exercises: [
    {
      t: "choice", q: "Amra is speaking. Choose her form.", bs: "Jučer sam ___ u školi.",
      options: ["radio", "radila", "radili", "radilo"], a: 1,
      why: "A woman speaking about herself uses the feminine participle: radila.",
    },
    {
      t: "choice", q: "Choose the participle that goes with oni.", bs: "Oni su ___ u Sarajevo.",
      options: ["išao", "išla", "išli", "išle"], a: 2,
      why: "Oni is masculine plural, so the participle ends in -li: išli.",
    },
    {
      t: "choice", q: "Which sentence has the correct word order?",
      options: ["Sam radio jučer.", "Jučer sam radio.", "Jučer radio sam.", "Radio jučer sam."], a: 1,
      why: "The short verb sam comes second, right after the first word.",
    },
    {
      t: "choice", q: "Which sentence means “She did not see the film”?",
      options: ["Ona nije vidjela film.", "Ona ne je vidjela film.", "Ona nije vidio film.", "Ona nisu vidjela film."], a: 0,
      why: "ne + je fuses into nije, and the participle is feminine: vidjela.",
    },
    {
      t: "fill", s: "Lejla je ___ kafu.", hint: "piti", a: ["pila"], en: "Lejla drank coffee.",
      why: "Lejla is a woman, so the participle ends in -la: pila.",
    },
    {
      t: "fill", s: "Amra, gdje si ___ jučer?", hint: "biti", a: ["bila"], en: "Amra, where were you yesterday?",
      why: "You are talking to a woman, so the participle is feminine: bila.",
    },
    {
      t: "fill", s: "Moj brat je ___ u pet.", hint: "doći", a: ["došao"], en: "My brother came at five.",
      why: "doći has an irregular participle: došao, došla.",
    },
    {
      t: "fill", s: "Studenti su ___ film.", hint: "gledati", a: ["gledali"], en: "The students watched a film.",
      why: "Masculine plural subjects take -li: gledali.",
    },
    {
      t: "build", en: "I worked yesterday.", a: "[Jučer sam radio|Radio sam jučer]", extra: ["je", "radim"],
      why: "sam must be the second word, whichever word you start with.",
    },
    {
      t: "build", en: "We were in Sarajevo.", a: "[Bili smo u Sarajevu|U Sarajevu smo bili]", extra: ["su", "bio"],
      why: "Without a pronoun the participle opens the sentence: Bili smo.",
    },
    {
      t: "build", en: "She did not drink coffee.", a: "[(Ona) nije pila kafu|(Ona) kafu nije pila]", extra: ["pio", "nisam"],
      why: "The negative of je is nije; the participle agrees with ona: pila.",
    },
    {
      t: "build", en: "What did you do last night?", a: "Šta si [radio sinoć|sinoć radio]", extra: ["je", "radiš"],
      why: "After a question word the short verb follows directly: Šta si…",
    },
    {
      t: "build", en: "My sister came back from Mostar.", a: "[Moja sestra se vratila iz Mostara|Moja se sestra vratila iz Mostara]", extra: ["vratio", "je"],
      why: "With se, the short verb je drops out: sestra se vratila.",
    },
    {
      t: "translate", to: "bs", q: "I was at home.",
      a: ["Ja sam [bio|bila] kod kuće", "[Bio|Bila] sam kod kuće", "Kod kuće sam [bio|bila]"],
      why: "A man says bio sam, a woman says bila sam.",
    },
    {
      t: "translate", to: "bs", q: "They went to school.",
      a: [
        "Oni su [išli|otišli] u školu", "One su [išle|otišle] u školu",
        "[Išli|Išle|Otišli|Otišle] su u školu", "U školu su [išli|išle|otišli|otišle]",
      ],
      why: "ići → išli (men or mixed), išle (women only).",
    },
    {
      t: "translate", to: "bs", q: "Did you see the film?",
      a: [
        "Jesi li [vidio|vidjela|gledao|gledala] film", "Da li si [vidio|vidjela|gledao|gledala] film",
        "Jeste li [vidjeli|vidjele|gledali|gledale] film", "Da li ste [vidjeli|vidjele|gledali|gledale] film",
      ],
      why: "Yes/no questions start with Jesi li… or Da li si…",
    },
    {
      t: "translate", to: "bs", q: "We did not work yesterday.",
      a: ["(Mi) nismo [radili|radile] jučer", "(Mi) jučer nismo [radili|radile]"],
      why: "Negative of smo is nismo, and it can start the sentence.",
    },
    {
      t: "translate", to: "en", q: "Jučer sam bila u Mostaru.",
      a: ["[Yesterday I was in Mostar|I was in Mostar yesterday]"],
    },
    {
      t: "translate", to: "en", q: "Nisu došli.",
      a: ["They did not [come|arrive]", "They have not [come|arrived]"],
    },
    {
      t: "match", q: "Match each form to its meaning.",
      pairs: [["radio sam", "I worked (a man)"], ["radila sam", "I worked (a woman)"], ["radili smo", "we worked"], ["radila je", "she worked"], ["radili su", "they worked"]],
    },
  ],
};
