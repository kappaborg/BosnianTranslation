import Link from "next/link";
import { SITE } from "@/lib/site";

const COLUMNS = [
  {
    title: "Bosnian",
    links: [
      { href: "/learn", label: "Course" },
      { href: "/grammar", label: "Grammar lessons" },
      { href: "/vocabulary", label: "Vocabulary" },
      { href: "/practice", label: "Practice" },
    ],
  },
  {
    title: "Tools",
    links: [
      { href: "/grammar/verbs", label: "Verb conjugator" },
      { href: "/grammar/nouns", label: "Noun declension" },
      { href: "/translator", label: "Translator" },
      { href: "/phrasebook", label: "Phrasebook" },
    ],
  },
  {
    title: "Turkish",
    links: [
      { href: "/turkish/learn", label: "Course" },
      { href: "/turkish/grammar", label: "Suffix builder" },
      { href: "/turkish/vocabulary", label: "Vocabulary" },
      { href: "/turkish/typing", label: "Typing practice" },
    ],
  },
  {
    title: "More",
    links: [
      { href: "/teach", label: "For teachers" },
      { href: "/explore", label: "Explore Bosnia" },
      { href: "/progress", label: "Your progress" },
      { href: SITE.repo, label: "Source on GitHub" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="no-print mt-24 bg-surface">
      <div className="kilim" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <p className="bs text-2xl font-semibold">{SITE.name}</p>
          <p className="mt-3 max-w-xs text-[0.9675rem] text-muted">
            Free Bosnian and Turkish courses for learners and teachers. Your progress is saved in this browser; no account needed.
          </p>
          <p lang="bs" className="bs mt-4 italic text-muted">Sretno s učenjem!</p>
        </div>
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-semibold text-muted">{column.title}</h2>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[0.9675rem] hover:text-river-deep hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
