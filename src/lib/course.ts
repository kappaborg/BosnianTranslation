import { NAV } from "./site";
import type { TargetLang } from "./types";

/** Everything that differs between the languages taught on the site. */
export interface Course {
  id: TargetLang;
  /** The language's English name, used in instructions ("Write this in Turkish."). */
  language: string;
  /** The language's own name. */
  nativeName: string;
  /** The course's front page. */
  home: string;
  /** What its pages' addresses start with: "" for Bosnian, "/turkish" for Turkish. */
  base: string;
  nav: readonly { href: string; label: string }[];
  /** Letters most keyboards lack, offered as buttons under text fields. */
  letters: string[];
  /** Short feedback in the language itself. */
  say: { correct: string; wrong: string; perfect: string; good: string; keepGoing: string; placeholder: string; allDone: string; noWords: string };
}

export const COURSES: Record<TargetLang, Course> = {
  bs: {
    id: "bs",
    language: "Bosnian",
    nativeName: "Bosanski",
    home: "/",
    base: "",
    nav: NAV,
    letters: ["č", "ć", "đ", "š", "ž"],
    say: { correct: "Tačno!", wrong: "Nije tačno.", perfect: "Savršeno!", good: "Bravo!", keepGoing: "Samo naprijed!", placeholder: "Napišite na bosanskom…", allDone: "Sve je urađeno.", noWords: "Još nema riječi." },
  },
  tr: {
    id: "tr",
    language: "Turkish",
    nativeName: "Türkçe",
    home: "/turkish",
    base: "/turkish",
    nav: [
      { href: "/turkish/learn", label: "Course" },
      { href: "/turkish/grammar", label: "Suffixes" },
      { href: "/turkish/vocabulary", label: "Vocabulary" },
      { href: "/turkish/typing", label: "Typing" },
    ],
    letters: ["ç", "ğ", "ı", "ö", "ş", "ü"],
    say: { correct: "Doğru!", wrong: "Yanlış.", perfect: "Mükemmel!", good: "Aferin!", keepGoing: "Devam et!", placeholder: "Türkçe yazın…", allDone: "Hepsi tamam.", noWords: "Henüz kelime yok." },
  },
};

/** The course a page belongs to: everything under /turkish is Turkish, the rest is Bosnian. */
export function courseOfPath(pathname: string): Course {
  return pathname === "/turkish" || pathname.startsWith("/turkish/") ? COURSES.tr : COURSES.bs;
}
