/** One place for the site's name and navigation. */
export const SITE = {
  name: "Bosanski",
  tagline: "Learn Bosnian, properly",
  description:
    "A complete, free Bosnian course: structured lessons from A1 to B1, clear grammar with live conjugation and declension tables, sentence-building and translation practice, spaced-repetition vocabulary and printable worksheets for teachers.",
  url: "https://prviba.vercel.app",
  repo: "https://github.com/kappaborg/BosnianTranslation",
};

export const NAV = [
  { href: "/learn", label: "Course" },
  { href: "/grammar", label: "Grammar" },
  { href: "/vocabulary", label: "Vocabulary" },
  { href: "/practice", label: "Practice" },
  { href: "/phrasebook", label: "Phrasebook" },
  { href: "/translator", label: "Translator" },
  { href: "/explore", label: "Explore" },
  { href: "/teach", label: "For teachers" },
] as const;
