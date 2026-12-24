# Bosanski

A free website for learning and teaching Bosnian: a structured course from A1 to B1, grammar lessons with live conjugation and declension tables, practice that makes you write and translate whole sentences, spaced-repetition vocabulary, and printable worksheets for teachers.

**Website:** https://prviba.vercel.app

## What is in it

| Section | What it does |
| --- | --- |
| **Course** (`/learn`) | Ten units across A1, A2 and B1. Each unit mixes grammar lessons, vocabulary decks and a dialogue, and ends with a review. Nothing is locked. |
| **Grammar** (`/grammar`) | 26 lessons: alphabet, gender, plural, all seven cases, present, past and future tense, reflexive and modal verbs, aspect, word order, imperative, conditional, comparison. Every lesson ends with its own practice set. |
| **Verb conjugator** (`/grammar/verbs`) | 70 verbs in the present, past and future, with negative and question forms and a drill for each verb. |
| **Noun declension** (`/grammar/nouns`) | 30 model nouns through all seven cases, singular and plural. |
| **Vocabulary** (`/vocabulary`) | 22 decks, 488 words with example sentences. Learn six words at a time, then review them on a spaced schedule. |
| **Practice** (`/practice`) | Tense trainer, sentence builder, translation in both directions, case trainer and eight guided writing tasks with model texts. |
| **Phrasebook** (`/phrasebook`) | 137 everyday phrases in ten situations, searchable. |
| **Translator** (`/translator`) | Machine translation for a quick meaning check, plus a breakdown of the Bosnian forms the course knows. |
| **Explore** (`/explore`) | Six places and six essays on history, food, music and literature, each with the words you will meet there. |
| **For teachers** (`/teach`) | Worksheet builder with an answer key (prints or saves as PDF) and a lesson outline for every unit. |
| **Progress** (`/progress`) | Points, streak, daily goal and course completion. Stored in the browser only; can be backed up to a file. |

Answers typed without č, ć, đ, š, ž are accepted with a reminder. Listening uses the browser's own Bosnian, Croatian or Serbian voice where one is installed.

## Running it

Requires Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build          # production build
npm run start          # serve the production build
npm run lint           # ESLint
npm run typecheck      # TypeScript
npm run check:content  # validate every lesson, deck, dialogue and exercise
npm run images         # rebuild the photo files after adding or replacing a photo
```

No environment variables or accounts are needed.

## How it is built

- **Next.js 16** (App Router), **React 19**, **TypeScript**, **Tailwind CSS 4**.
- No database. Every page is static; learner progress lives in `localStorage`.
- The only server code is `src/app/api/translate/route.ts`, a small proxy to the public MyMemory translation API.

```
src/
  app/         pages and the translate API route
  components/  UI, including the exercise engine (components/exercise)
  content/     all teaching material, as typed data
    grammar/   one file per grammar lesson
    vocab/     decks by level (a1, a2, b1)
    course.ts  the order of the course
  lib/
    verbs.ts   verb data and the conjugation engine
    nouns.ts   noun paradigms
    drills.ts  generated exercises
    text.ts    answer checking
    site.ts    site name, address and navigation
assets/
  places/      original photos (not served; see "Photos" below)
scripts/
  check-content.mts  content validator
  build-images.mjs   turns the original photos into small cached files
```

## Adding or correcting content

All teaching material is plain data in `src/content`, so a correction is usually a one-line edit.

- **Fix a sentence or an answer:** edit the file in `src/content/grammar`, `src/content/vocab` or `src/content/dialogues.ts`.
- **Add a grammar lesson:** copy an existing file in `src/content/grammar`, then add it to `src/content/grammar/index.ts` and to a unit in `src/content/course.ts`.
- **Add a verb or noun:** add an entry to `src/lib/verbs.ts` or `src/lib/nouns.ts`. Its tables, drills and pages are generated.

Accepted answers use a small pattern syntax: `(optional)` words and `[one|other]` alternatives, for example `"[Ja sam|Bio sam] (jučer) u Mostaru"`.

Run `npm run check:content` after any change. It catches broken answer keys, bad markup and duplicate ids.

The course teaches standard Bosnian in the ijekavian form (*mlijeko*, *gdje*, *šta*, *hljeb*, *kafa*, *sedmica*, *historija*). Corrections from native speakers and teachers are very welcome: please open an issue or a pull request.

## Photos

Original photos live in `assets/places/<place>/<number>.jpg` and are never served as they are. `npm run images` writes small AVIF and WebP versions in four widths to `public/images/places` and records them in `src/content/place-photos.json`. Pages show them with the `PlacePhoto` component, so each visitor downloads only the size their screen needs, and the files are cached for a year.

To add or replace a photo: put the file in `assets/places/<place>/`, run `npm run images`, reference it in `src/content/places.ts` as `"<place>/<number>"`, and commit the generated files.

## Changing the name or address

The site name, tagline and public address are in `src/lib/site.ts`.

## Licence

See [LICENSE](LICENSE).
