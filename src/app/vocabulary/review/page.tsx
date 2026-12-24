import type { Metadata } from "next";
import Link from "next/link";
import { FlashcardReview } from "@/components/vocab/flashcard-review";

export const metadata: Metadata = {
  title: "Review your words",
  description: "Spaced-repetition review of the Bosnian words you have learned.",
};

export default function ReviewPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 lg:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/vocabulary" className="hover:text-river-deep hover:underline">Vocabulary</Link>
        <span className="mx-2" aria-hidden>/</span>
        <span>Review</span>
      </nav>
      <header className="mt-4">
        <p lang="bs" className="bs text-xl italic text-muted">Ponavljanje</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Review your words</h1>
      </header>
      <div className="mt-8"><FlashcardReview /></div>
    </div>
  );
}
