import type { LessonRef, Unit } from "@/lib/types";

type Draft = LessonRef extends infer L ? (L extends LessonRef ? Omit<L, "id"> : never) : never;

const g = (topic: string, title: string): Draft => ({ kind: "grammar", title, topic });
const v = (deck: string, title: string): Draft => ({ kind: "vocab", title, deck });
const d = (dialogue: string, title: string): Draft => ({ kind: "dialogue", title, dialogue });
const r = (title = "Unit review"): Draft => ({ kind: "review", title });

function unit(id: string, level: Unit["level"], title: string, bsTitle: string, goal: string, lessons: Draft[]): Unit {
  return { id, level, title, bsTitle, goal, lessons: lessons.map((lesson, i) => ({ ...lesson, id: `${id}-${i + 1}` }) as LessonRef) };
}

/** The guided path: ten units from first words to everyday fluency. */
export const UNITS: Unit[] = [
  unit("u1", "A1", "First words", "Prve riječi", "Read anything aloud, greet people and introduce yourself.", [
    g("alphabet", "The alphabet and its sounds"),
    v("greetings", "Greetings and politeness"),
    g("pronouns-biti", "I am, you are"),
    d("meeting", "Dialogue: nice to meet you"),
    v("essentials", "Little words you need everywhere"),
    r(),
  ]),
  unit("u2", "A1", "People and things", "Ljudi i stvari", "Name the people and things around you and say what they are like.", [
    g("noun-gender", "He, she or it: gender"),
    v("people-family", "People and family"),
    g("noun-plural", "One and many: plural"),
    g("adjectives", "Describing with adjectives"),
    v("describing", "Words for describing"),
    g("possessives", "My, your, their"),
    d("my-family", "Dialogue: my family"),
    r(),
  ]),
  unit("u3", "A1", "What I do", "Šta radim", "Talk about your day in the present tense, ask questions and say no.", [
    v("everyday-verbs", "Everyday verbs"),
    g("present-tense", "The present tense"),
    g("negation-questions", "Saying no and asking questions"),
    v("food-drink", "Food and drink"),
    g("accusative", "The object: accusative"),
    d("at-the-cafe", "Dialogue: at the café"),
    r(),
  ]),
  unit("u4", "A1", "Around town", "Po gradu", "Say where things are and where you are going, count, pay and tell the time.", [
    v("city-places", "Places in town"),
    g("locative", "Where: the locative"),
    v("home", "At home"),
    g("numbers", "Numbers and counting"),
    v("time-days", "Days, months and time"),
    v("colours-clothes", "Colours and clothes"),
    d("asking-directions", "Dialogue: asking the way"),
    r(),
  ]),
  unit("u5", "A2", "Yesterday", "Jučer", "Tell what happened, in the past tense.", [
    g("past-tense", "The past tense"),
    v("free-time", "Free time"),
    g("reflexive-verbs", "Verbs with se"),
    d("what-did-you-do", "Dialogue: what did you do?"),
    v("weather-seasons", "Weather and seasons"),
    r(),
  ]),
  unit("u6", "A2", "Tomorrow", "Sutra", "Make plans in the future tense and say what you can, must and want to do.", [
    g("future-tense", "The future tense"),
    v("travel-transport", "Travel and transport"),
    g("modal-verbs", "Can, must, want"),
    d("summer-plans", "Dialogue: summer plans"),
    r(),
  ]),
  unit("u7", "A2", "The cases", "Padeži", "Use all seven cases: of, to, with, from and in.", [
    g("cases-overview", "The seven cases at a glance"),
    g("genitive", "Of, from, none: genitive"),
    v("shopping-money", "Shopping and money"),
    d("at-the-market", "Dialogue: at the market"),
    g("dative", "To and for: dative"),
    g("instrumental", "With and by: instrumental"),
    g("vocative", "Calling someone: vocative"),
    g("prepositions", "Prepositions and their cases"),
    v("restaurant-cafe", "Restaurant and café"),
    r(),
  ]),
  unit("u8", "A2", "Sounding natural", "Prirodan govor", "Choose the right verb aspect and put the short words where they belong.", [
    g("verb-aspect", "Doing and getting done: aspect"),
    g("word-order", "Word order and the short words"),
    v("body-health", "Body and health"),
    d("at-the-doctor", "Dialogue: at the doctor"),
    v("work-school", "Work and school"),
    v("nature-animals", "Nature and animals"),
    r(),
  ]),
  unit("u9", "B1", "Nuance", "Nijanse", "Give advice, make polite requests, compare things and say what would happen.", [
    g("imperative", "Telling and asking: imperative"),
    g("conditional", "Would: the conditional"),
    g("comparison", "Bigger, the biggest"),
    v("feelings-opinions", "Feelings and opinions"),
    d("renting-a-flat", "Dialogue: renting a flat"),
    v("connecting-words", "Connecting words"),
    r(),
  ]),
  unit("u10", "B1", "Living language", "Živi jezik", "Follow everyday Bosnian, with its idioms and the words that carry its culture.", [
    v("bosnian-life", "Words of Bosnian life"),
    v("idioms", "Idioms and expressions"),
    d("a-day-in-sarajevo", "Dialogue: a day in Sarajevo"),
    r("Final review"),
  ]),
];

export const ALL_LESSONS: { lesson: LessonRef; unit: Unit }[] = UNITS.flatMap((u) => u.lessons.map((lesson) => ({ lesson, unit: u })));

/** Where a lesson lives. */
export function lessonHref(lesson: LessonRef, unitId: string): string {
  switch (lesson.kind) {
    case "grammar":
      return `/grammar/${lesson.topic}`;
    case "vocab":
      return `/vocabulary/${lesson.deck}`;
    case "dialogue":
      return `/learn/dialogue/${lesson.dialogue}`;
    case "review":
      return `/learn/review/${unitId}`;
  }
}

/** The progress key a lesson is recorded under. */
export function lessonKey(lesson: LessonRef, unitId: string): string {
  switch (lesson.kind) {
    case "grammar":
      return `grammar:${lesson.topic}`;
    case "vocab":
      return `vocab:${lesson.deck}`;
    case "dialogue":
      return `dialogue:${lesson.dialogue}`;
    case "review":
      return `review:${unitId}`;
  }
}

/** The lesson that follows the one recorded under `key`, for "next lesson" buttons. */
export function nextInCourse(key: string): { href: string; label: string } | undefined {
  const index = ALL_LESSONS.findIndex(({ lesson, unit: u }) => lessonKey(lesson, u.id) === key);
  const following = index === -1 ? undefined : ALL_LESSONS[index + 1];
  if (!following) return undefined;
  return { href: lessonHref(following.lesson, following.unit.id), label: `Next: ${following.lesson.title}` };
}

export const LEVELS: { id: Unit["level"]; name: string; blurb: string }[] = [
  { id: "A1", name: "Beginner", blurb: "Sounds, first sentences, the present tense and getting around." },
  { id: "A2", name: "Elementary", blurb: "Past and future, all seven cases and natural word order." },
  { id: "B1", name: "Intermediate", blurb: "Commands, conditionals, comparison and living, idiomatic Bosnian." },
];
