import type { Metadata } from "next";
import { ParagraphTyping } from "@/components/turkish/paragraph-typing";

export const metadata: Metadata = {
  title: "Turkish typing practice",
  description: "Copy short Turkish paragraphs and get marked letter by letter, to get used to ç, ğ, ı, ö, ş and ü.",
};

export default function TurkishTypingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header>
        <p lang="tr" className="bs text-xl italic text-muted">Yazma alıştırması</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Typing practice</h1>
        <p className="mt-4 text-xl text-muted">
          One short paragraph per unit, made only of words and suffixes from that unit. The translation follows along sentence by sentence.
        </p>
      </header>
      <div className="mt-8">
        <ParagraphTyping />
      </div>
    </div>
  );
}
