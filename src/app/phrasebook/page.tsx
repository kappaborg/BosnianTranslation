import type { Metadata } from "next";
import { Phrasebook } from "@/components/tools/phrasebook";
import { phraseGroups } from "@/content/phrases";

const total = phraseGroups.reduce((sum, group) => sum + group.phrases.length, 0);

export const metadata: Metadata = {
  title: "Bosnian phrasebook",
  description: `${total} everyday Bosnian phrases for travel: greetings, cafés and restaurants, directions, shopping, transport, accommodation and emergencies.`,
};

export default function PhrasebookPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Fraze za svaki dan</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Phrasebook</h1>
        <p className="mt-4 text-xl text-muted">{total} phrases for real situations, ready to read out. This page prints cleanly if you want it on paper.</p>
      </header>
      <div className="mt-10"><Phrasebook groups={phraseGroups} /></div>
    </div>
  );
}
