import type { Metadata } from "next";
import Link from "next/link";
import { TurkishReview } from "@/components/turkish/review";

export const metadata: Metadata = {
  title: "Review your Turkish words",
  description: "Spaced-repetition review of the Turkish words you have learned.",
};

export default function TurkishReviewPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 lg:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/turkish/vocabulary" className="hover:text-river-deep hover:underline">Vocabulary</Link>
        <span className="mx-2" aria-hidden>/</span>
        <span>Review</span>
      </nav>
      <header className="mt-4">
        <p lang="tr" className="bs text-xl italic text-muted">Tekrar</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Review your words</h1>
      </header>
      <div className="mt-8"><TurkishReview /></div>
    </div>
  );
}
