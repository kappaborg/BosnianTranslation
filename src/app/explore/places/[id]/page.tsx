import { PlacePhoto } from "@/components/place-photo";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/page-skeleton";
import { Clock, MapPin, Ticket } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Prose } from "@/components/markup";
import { SpeakButton } from "@/components/speak-button";
import { PLACE_BY_ID, places } from "@/content/places";

export function generateStaticParams() {
  return places.map((place) => ({ id: place.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const place = PLACE_BY_ID.get(id);
  return place ? { title: place.name, description: place.blurb } : {};
}

export default function PlacePage({ params }: { params: Promise<{ id: string }> }) {
  // The content depends on the URL, so it streams in behind a placeholder and
  // every link to this route can share one prefetched shell.
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const place = PLACE_BY_ID.get(id);
  if (!place) notFound();
  const [hero, ...rest] = place.images;
  const map = `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=15/${place.lat}/${place.lng}`;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/explore" className="hover:text-river-deep hover:underline">Explore</Link>
        <span className="mx-2" aria-hidden>/</span>
        <span>Places</span>
      </nav>
      <header className="mt-4 max-w-3xl">
        <p className="text-muted">{place.kind}, {place.town}</p>
        <h1 lang="bs" className="bs mt-1 !text-5xl font-semibold sm:!text-6xl">{place.bsName}</h1>
        <p className="mt-2 text-2xl">{place.name}</p>
        <p className="mt-3 text-lg text-muted">{place.blurb}</p>
      </header>

      <div className="mt-8 grid gap-3 md:grid-cols-4 md:grid-rows-2">
        <PlacePhoto photo={hero.photo} alt={hero.alt} priority sizes="(min-width: 1280px) 930px, (min-width: 1024px) 75vw, (min-width: 768px) 50vw, 100vw" className="h-full max-h-[32rem] w-full rounded-2xl object-cover md:col-span-2 md:row-span-2 lg:col-span-3" />
        {rest.slice(0, 2).map((image) => (
          <PlacePhoto key={image.photo} photo={image.photo} alt={image.alt} sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw" className="hidden h-full w-full rounded-2xl object-cover md:col-span-2 md:block lg:col-span-1" />
        ))}
      </div>

      <div className="mt-12 grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <article className="prose-lesson min-w-0">
          <h2 className="!mt-0">History</h2>
          {place.history.map((paragraph) => <p key={paragraph}><Prose>{paragraph}</Prose></p>)}
          <h2>Why it matters</h2>
          {place.significance.map((paragraph) => <p key={paragraph}><Prose>{paragraph}</Prose></p>)}
          <h2>Visiting</h2>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3">
              <Clock className="mt-1 size-5 shrink-0 text-river" aria-hidden />
              <div><dt className="font-semibold">Hours</dt><dd className="text-muted">{place.visiting.hours}</dd></div>
            </div>
            <div className="flex gap-3">
              <Ticket className="mt-1 size-5 shrink-0 text-river" aria-hidden />
              <div><dt className="font-semibold">Entry</dt><dd className="text-muted">{place.visiting.fee}</dd></div>
            </div>
          </dl>
          <ul className="max-w-[68ch] list-disc space-y-1.5 pl-5 marker:text-river">
            {place.visiting.tips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
          <p>
            <a href={map} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
              <MapPin className="size-4" aria-hidden /> Open on OpenStreetMap
            </a>
          </p>
        </article>

        <aside className="space-y-8">
          <section>
            <h2 className="text-xl">Words you will meet here</h2>
            <dl className="panel mt-3 divide-y divide-line">
              {place.words.map(([bs, en]) => (
                <div key={bs} className="flex items-center gap-2 px-4 py-2.5">
                  <dt lang="bs" className="bs flex-1 text-lg font-medium">{bs}</dt>
                  <dd className="text-right text-[0.9675rem] text-muted">{en}</dd>
                  <SpeakButton text={bs} className="-mr-2" />
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="text-xl">Say it on the spot</h2>
            <ul className="panel mt-3 divide-y divide-line">
              {place.phrases.map(([bs, en]) => (
                <li key={bs} className="flex items-start gap-2 px-4 py-3">
                  <div className="flex-1">
                    <p lang="bs" className="bs text-lg font-medium">{bs}</p>
                    <p className="text-[0.9675rem] text-muted">{en}</p>
                  </div>
                  <SpeakButton text={bs} className="-mr-2" />
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      {/* Photos not already shown beside the lead image. On small screens that is all of them. */}
      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        {rest.map((image, i) => (
          <PlacePhoto
            key={image.photo}
            photo={image.photo}
            alt={image.alt}
            sizes="(min-width: 1280px) 620px, (min-width: 640px) 50vw, 100vw"
            className={`aspect-[3/2] w-full rounded-2xl object-cover ${i < 2 ? "md:hidden" : rest.length === 3 ? "sm:col-span-2 sm:aspect-[21/9]" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
