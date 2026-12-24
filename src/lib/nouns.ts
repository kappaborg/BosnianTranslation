/**
 * Noun paradigms. Every form is written out by hand: Bosnian declension has
 * too many sound changes (knjiga -> knjizi, pas -> psa, sestra -> sestara)
 * for a rule engine to be trusted in a teaching tool.
 */

export const CASES = [
  { id: "nom", name: "Nominative", bs: "nominativ", question: "ko? šta?", use: "the subject" },
  { id: "gen", name: "Genitive", bs: "genitiv", question: "koga? čega?", use: "of, from, none of" },
  { id: "dat", name: "Dative", bs: "dativ", question: "kome? čemu?", use: "to, for someone" },
  { id: "acc", name: "Accusative", bs: "akuzativ", question: "koga? šta?", use: "the direct object" },
  { id: "voc", name: "Vocative", bs: "vokativ", question: "hej!", use: "calling someone" },
  { id: "ins", name: "Instrumental", bs: "instrumental", question: "s kim? čime?", use: "with, by means of" },
  { id: "loc", name: "Locative", bs: "lokativ", question: "o kome? o čemu? gdje?", use: "in, on, about" },
] as const;

export type CaseId = (typeof CASES)[number]["id"];
type Forms = [string, string, string, string, string, string, string];

export interface Noun {
  nom: string;
  en: string;
  gender: "m" | "f" | "n";
  animate?: boolean;
  sg: Forms;
  pl: Forms;
  /** English plural, when it is not just +s. */
  enPl?: string;
  note?: string;
  /** The pattern this noun illustrates. */
  pattern: string;
}

export const NOUNS: Noun[] = [
  {
    nom: "grad", en: "city", enPl: "cities", gender: "m", pattern: "Masculine, hard consonant, long plural (-ovi)",
    sg: ["grad", "grada", "gradu", "grad", "grade", "gradom", "gradu"],
    pl: ["gradovi", "gradova", "gradovima", "gradove", "gradovi", "gradovima", "gradovima"],
    note: "Most one-syllable masculine nouns add -ov- in the plural.",
  },
  {
    nom: "prozor", en: "window", gender: "m", pattern: "Masculine, inanimate",
    sg: ["prozor", "prozora", "prozoru", "prozor", "prozore", "prozorom", "prozoru"],
    pl: ["prozori", "prozora", "prozorima", "prozore", "prozori", "prozorima", "prozorima"],
    note: "Inanimate masculine nouns keep the nominative form in the accusative.",
  },
  {
    nom: "film", en: "film", gender: "m", pattern: "Masculine, hard consonant, long plural (-ovi)",
    sg: ["film", "filma", "filmu", "film", "filme", "filmom", "filmu"],
    pl: ["filmovi", "filmova", "filmovima", "filmove", "filmovi", "filmovima", "filmovima"],
  },
  {
    nom: "dan", en: "day", gender: "m", pattern: "Masculine, inanimate",
    sg: ["dan", "dana", "danu", "dan", "dane", "danom", "danu"],
    pl: ["dani", "dana", "danima", "dane", "dani", "danima", "danima"],
  },
  {
    nom: "jezik", en: "language", gender: "m", pattern: "Masculine in -k (k → c before -i)",
    sg: ["jezik", "jezika", "jeziku", "jezik", "jeziče", "jezikom", "jeziku"],
    pl: ["jezici", "jezika", "jezicima", "jezike", "jezici", "jezicima", "jezicima"],
    note: "k becomes c before the plural -i: jezik → jezici.",
  },
  {
    nom: "student", en: "student", gender: "m", animate: true, pattern: "Masculine, animate",
    sg: ["student", "studenta", "studentu", "studenta", "studente", "studentom", "studentu"],
    pl: ["studenti", "studenata", "studentima", "studente", "studenti", "studentima", "studentima"],
    note: "Animate masculine nouns use the genitive form in the accusative: vidim studenta.",
  },
  {
    nom: "učenik", en: "pupil", gender: "m", animate: true, pattern: "Masculine in -k (k → c, k → č)",
    sg: ["učenik", "učenika", "učeniku", "učenika", "učeniče", "učenikom", "učeniku"],
    pl: ["učenici", "učenika", "učenicima", "učenike", "učenici", "učenicima", "učenicima"],
    note: "k → č in the vocative (učeniče) and k → c in the plural (učenici).",
  },
  {
    nom: "prijatelj", en: "friend", gender: "m", animate: true, pattern: "Masculine, soft consonant (-em, -u)",
    sg: ["prijatelj", "prijatelja", "prijatelju", "prijatelja", "prijatelju", "prijateljem", "prijatelju"],
    pl: ["prijatelji", "prijatelja", "prijateljima", "prijatelje", "prijatelji", "prijateljima", "prijateljima"],
    note: "After a soft consonant (lj, nj, j, č, ć, š, ž, đ) the instrumental is -em and the vocative -u.",
  },
  {
    nom: "učitelj", en: "teacher", gender: "m", animate: true, pattern: "Masculine, soft consonant (-em, -u)",
    sg: ["učitelj", "učitelja", "učitelju", "učitelja", "učitelju", "učiteljem", "učitelju"],
    pl: ["učitelji", "učitelja", "učiteljima", "učitelje", "učitelji", "učiteljima", "učiteljima"],
  },
  {
    nom: "pas", en: "dog", gender: "m", animate: true, pattern: "Masculine with a fleeting a",
    sg: ["pas", "psa", "psu", "psa", "pse", "psom", "psu"],
    pl: ["psi", "pasa", "psima", "pse", "psi", "psima", "psima"],
    note: "The a disappears as soon as an ending is added (pas → psa) and returns in the genitive plural (pasa).",
  },
  {
    nom: "otac", en: "father", gender: "m", animate: true, pattern: "Masculine with a fleeting a",
    sg: ["otac", "oca", "ocu", "oca", "oče", "ocem", "ocu"],
    pl: ["očevi", "očeva", "očevima", "očeve", "očevi", "očevima", "očevima"],
  },
  {
    nom: "brat", en: "brother", gender: "m", animate: true, pattern: "Irregular plural (braća)",
    sg: ["brat", "brata", "bratu", "brata", "brate", "bratom", "bratu"],
    pl: ["braća", "braće", "braći", "braću", "braćo", "braćom", "braći"],
    note: "The plural braća is a collective noun that declines like a feminine singular, but takes a plural verb: braća su došla.",
  },
  {
    nom: "čovjek", en: "man, person", enPl: "people", gender: "m", animate: true, pattern: "Irregular plural (ljudi)",
    sg: ["čovjek", "čovjeka", "čovjeku", "čovjeka", "čovječe", "čovjekom", "čovjeku"],
    pl: ["ljudi", "ljudi", "ljudima", "ljude", "ljudi", "ljudima", "ljudima"],
    note: "The plural comes from a different word altogether: čovjek → ljudi.",
  },
  {
    nom: "žena", en: "woman", enPl: "women", gender: "f", animate: true, pattern: "Feminine in -a",
    sg: ["žena", "žene", "ženi", "ženu", "ženo", "ženom", "ženi"],
    pl: ["žene", "žena", "ženama", "žene", "žene", "ženama", "ženama"],
  },
  {
    nom: "škola", en: "school", gender: "f", pattern: "Feminine in -a",
    sg: ["škola", "škole", "školi", "školu", "školo", "školom", "školi"],
    pl: ["škole", "škola", "školama", "škole", "škole", "školama", "školama"],
  },
  {
    nom: "kuća", en: "house", gender: "f", pattern: "Feminine in -a",
    sg: ["kuća", "kuće", "kući", "kuću", "kućo", "kućom", "kući"],
    pl: ["kuće", "kuća", "kućama", "kuće", "kuće", "kućama", "kućama"],
  },
  {
    nom: "kafa", en: "coffee", gender: "f", pattern: "Feminine in -a",
    sg: ["kafa", "kafe", "kafi", "kafu", "kafo", "kafom", "kafi"],
    pl: ["kafe", "kafa", "kafama", "kafe", "kafe", "kafama", "kafama"],
    note: "You will also hear and read kahva, the traditional Bosnian form.",
  },
  {
    nom: "knjiga", en: "book", gender: "f", pattern: "Feminine in -ga / -ka (g → z, k → c)",
    sg: ["knjiga", "knjige", "knjizi", "knjigu", "knjigo", "knjigom", "knjizi"],
    pl: ["knjige", "knjiga", "knjigama", "knjige", "knjige", "knjigama", "knjigama"],
    note: "g becomes z before the dative and locative -i: knjiga → u knjizi.",
  },
  {
    nom: "rijeka", en: "river", gender: "f", pattern: "Feminine in -ga / -ka (g → z, k → c)",
    sg: ["rijeka", "rijeke", "rijeci", "rijeku", "rijeko", "rijekom", "rijeci"],
    pl: ["rijeke", "rijeka", "rijekama", "rijeke", "rijeke", "rijekama", "rijekama"],
    note: "k becomes c before the dative and locative -i: rijeka → na rijeci.",
  },
  {
    nom: "majka", en: "mother", gender: "f", animate: true, pattern: "Feminine in -ga / -ka (g → z, k → c)",
    sg: ["majka", "majke", "majci", "majku", "majko", "majkom", "majci"],
    pl: ["majke", "majki", "majkama", "majke", "majke", "majkama", "majkama"],
  },
  {
    nom: "djevojka", en: "girl, young woman", enPl: "girls", gender: "f", animate: true, pattern: "Feminine in -ga / -ka (g → z, k → c)",
    sg: ["djevojka", "djevojke", "djevojci", "djevojku", "djevojko", "djevojkom", "djevojci"],
    pl: ["djevojke", "djevojaka", "djevojkama", "djevojke", "djevojke", "djevojkama", "djevojkama"],
    note: "A consonant cluster at the end of the stem is split by a in the genitive plural: djevojka → djevojaka.",
  },
  {
    nom: "sestra", en: "sister", gender: "f", animate: true, pattern: "Feminine in -a, genitive plural with inserted a",
    sg: ["sestra", "sestre", "sestri", "sestru", "sestro", "sestrom", "sestri"],
    pl: ["sestre", "sestara", "sestrama", "sestre", "sestre", "sestrama", "sestrama"],
    note: "A consonant cluster at the end of the stem is split by a in the genitive plural: sestra → sestara.",
  },
  {
    nom: "noć", en: "night", gender: "f", pattern: "Feminine ending in a consonant",
    sg: ["noć", "noći", "noći", "noć", "noći", "noći", "noći"],
    pl: ["noći", "noći", "noćima", "noći", "noći", "noćima", "noćima"],
    note: "A small group of feminine nouns end in a consonant and take -i almost everywhere. The instrumental is also noću.",
  },
  {
    nom: "ljubav", en: "love", gender: "f", pattern: "Feminine ending in a consonant",
    sg: ["ljubav", "ljubavi", "ljubavi", "ljubav", "ljubavi", "ljubavlju", "ljubavi"],
    pl: ["ljubavi", "ljubavi", "ljubavima", "ljubavi", "ljubavi", "ljubavima", "ljubavima"],
    note: "The instrumental is ljubavlju (also ljubavi).",
  },
  {
    nom: "selo", en: "village", gender: "n", pattern: "Neuter in -o",
    sg: ["selo", "sela", "selu", "selo", "selo", "selom", "selu"],
    pl: ["sela", "sela", "selima", "sela", "sela", "selima", "selima"],
  },
  {
    nom: "mjesto", en: "place", gender: "n", pattern: "Neuter in -o",
    sg: ["mjesto", "mjesta", "mjestu", "mjesto", "mjesto", "mjestom", "mjestu"],
    pl: ["mjesta", "mjesta", "mjestima", "mjesta", "mjesta", "mjestima", "mjestima"],
  },
  {
    nom: "pismo", en: "letter", gender: "n", pattern: "Neuter in -o, genitive plural with inserted a",
    sg: ["pismo", "pisma", "pismu", "pismo", "pismo", "pismom", "pismu"],
    pl: ["pisma", "pisama", "pismima", "pisma", "pisma", "pismima", "pismima"],
  },
  {
    nom: "more", en: "sea", gender: "n", pattern: "Neuter in -e",
    sg: ["more", "mora", "moru", "more", "more", "morem", "moru"],
    pl: ["mora", "mora", "morima", "mora", "mora", "morima", "morima"],
    note: "Neuter nouns in -e take -em in the instrumental.",
  },
  {
    nom: "ime", en: "name", gender: "n", pattern: "Neuter with a stem extension (-en-, -et-)",
    sg: ["ime", "imena", "imenu", "ime", "ime", "imenom", "imenu"],
    pl: ["imena", "imena", "imenima", "imena", "imena", "imenima", "imenima"],
    note: "A few neuter nouns grow an extra syllable before the endings: ime → imena, vrijeme → vremena.",
  },
  {
    nom: "dijete", en: "child", enPl: "children", gender: "n", animate: true, pattern: "Neuter with a stem extension (-en-, -et-)",
    sg: ["dijete", "djeteta", "djetetu", "dijete", "dijete", "djetetom", "djetetu"],
    pl: ["djeca", "djece", "djeci", "djecu", "djeco", "djecom", "djeci"],
    note: "The plural djeca is a collective noun that declines like a feminine singular, but takes a plural verb: djeca su došla.",
  },
];

export const NOUN_BY_NOM = new Map(NOUNS.map((noun) => [noun.nom, noun]));

export const GENDER_LABEL = { m: "masculine", f: "feminine", n: "neuter" } as const;

export function englishPlural(noun: Noun): string {
  if (noun.enPl) return noun.enPl;
  const first = noun.en.split(",")[0];
  return `${first}s`;
}

/**
 * Sentence frames that force one case. `___` takes the noun.
 * `people` frames are only used with animate nouns, `things` with any.
 */
export const CASE_FRAMES: Record<
  CaseId,
  { sg: string; pl: string; enSg: string; enPl: string; animateOnly?: boolean }
> = {
  nom: { sg: "Ovo je ___.", pl: "Ovo su ___.", enSg: "This is a ___.", enPl: "These are ___." },
  gen: { sg: "Ovdje nema ___.", pl: "Ovdje nema ___.", enSg: "There is no ___ here.", enPl: "There are no ___ here." },
  dat: { sg: "Prilazim ___.", pl: "Prilazim ___.", enSg: "I am walking up to the ___.", enPl: "I am walking up to the ___." },
  acc: { sg: "Vidim ___.", pl: "Vidim ___.", enSg: "I see a ___.", enPl: "I see ___." },
  voc: { sg: "Hej, ___!", pl: "Hej, ___!", enSg: "Hey, ___!", enPl: "Hey, ___!", animateOnly: true },
  ins: { sg: "Stojim pred ___.", pl: "Stojim pred ___.", enSg: "I am standing in front of the ___.", enPl: "I am standing in front of the ___." },
  loc: { sg: "Govorimo o ___.", pl: "Govorimo o ___.", enSg: "We are talking about the ___.", enPl: "We are talking about the ___." },
};
