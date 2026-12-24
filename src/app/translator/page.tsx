import type { Metadata } from "next";
import Link from "next/link";
import { Translator } from "@/components/tools/translator";

export const metadata: Metadata = {
  title: "Bosnian translator",
  description: "Translate between Bosnian and English, Turkish, German and more, and see which verb and noun forms the Bosnian text contains.",
};

export default function TranslatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Prevodilac</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Translator</h1>
        <p className="mt-4 text-xl text-muted">
          For a quick meaning check. To actually learn how the sentence is built, the <Link href="/grammar" className="link">grammar lessons</Link> are the place.
        </p>
      </header>
      <div className="mt-8"><Translator /></div>
    </div>
  );
}
