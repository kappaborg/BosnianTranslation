import type { Metadata } from "next";
import { ProgressDashboard } from "@/components/progress-dashboard";

export const metadata: Metadata = { title: "Your progress", description: "Your streak, points, finished lessons and learned words." };

export default function ProgressPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Moj napredak</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Your progress</h1>
      </header>
      <div className="mt-10"><ProgressDashboard /></div>
    </div>
  );
}
