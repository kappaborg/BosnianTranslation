import { PlacePhoto } from "@/components/place-photo";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/content/culture";
import { places } from "@/content/places";

export const metadata: Metadata = {
  title: "Explore Bosnia and Herzegovina",
  description: "Places to visit and essays on Bosnian history, traditions, food, music, art and literature, each with the Bosnian words you will meet there.",
};

export default function ExplorePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-14">
      <header className="max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">Bosna i Hercegovina</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">The country behind the language</h1>
        <p className="mt-4 text-xl text-muted">
          A language makes more sense when you know where it lives. Each place and essay here comes with the words you will meet on the spot.
        </p>
      </header>

      <section className="mt-12" aria-labelledby="places-h">
        <h2 id="places-h" className="text-2xl">Places</h2>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place, index) => (
            <li key={place.id}>
              <Link href={`/explore/places/${place.id}`} className="panel group block h-full overflow-hidden hover:border-river">
                <PlacePhoto
                  photo={place.images[0].photo}
                  alt={place.images[0].alt}
                  sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  priority={index < 3}
                  className="aspect-[3/2] w-full bg-sunken object-cover"
                />
                <div className="p-5">
                  <p className="text-sm text-muted">{place.kind}, {place.town}</p>
                  <h3 lang="bs" className="bs mt-1 text-2xl font-semibold group-hover:text-river-deep">{place.bsName}</h3>
                  <p className="mt-2 text-[0.9675rem] text-muted">{place.blurb}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 grid gap-x-10 gap-y-5 lg:grid-cols-[16rem_minmax(0,1fr)]" aria-labelledby="culture-h">
        <div>
          <h2 id="culture-h" className="text-2xl">Culture</h2>
          <p className="mt-2 text-muted">Six short essays. Each ends with its key words and a few questions.</p>
        </div>
        <ul className="panel divide-y divide-line">
          {articles.map((article) => (
            <li key={article.id}>
              <Link href={`/explore/culture/${article.id}`} className="group flex items-center gap-4 px-5 py-4 first:rounded-t-[1.125rem] last:rounded-b-[1.125rem] hover:bg-river-tint">
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-3">
                    <span className="text-lg font-semibold group-hover:text-river-deep">{article.title}</span>
                    <span lang="bs" className="bs italic text-muted">{article.bsTitle}</span>
                  </span>
                  <span className="mt-0.5 block text-[0.9675rem] text-muted">{article.blurb}</span>
                </span>
                <span className="hidden shrink-0 text-sm text-muted sm:block">{article.minutes} min read</span>
                <ArrowRight className="size-5 shrink-0 text-muted group-hover:text-river-deep" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
