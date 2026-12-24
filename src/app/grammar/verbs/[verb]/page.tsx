import { Suspense } from "react";
import { PageSkeleton } from "@/components/page-skeleton";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConjugationTable } from "@/components/grammar/tables";
import { VerbDrill } from "@/components/practice/drills";
import { SpeakButton } from "@/components/speak-button";
import { slug } from "@/lib/slug";
import type { Tense } from "@/lib/types";
import { getVerb, present, presentGroup, standalone, VERBS } from "@/lib/verbs";

const BY_SLUG = new Map(VERBS.map((verb) => [slug(verb.inf), verb]));
const TENSES: Tense[] = ["present", "past", "future"];

export function generateStaticParams() {
  return VERBS.map((verb) => ({ verb: slug(verb.inf) }));
}

export async function generateMetadata({ params }: { params: Promise<{ verb: string }> }): Promise<Metadata> {
  const { verb: id } = await params;
  const verb = BY_SLUG.get(id);
  if (!verb) return {};
  return {
    title: `${verb.inf} (${verb.en}): conjugation`,
    description: `Bosnian verb ${verb.inf} (${verb.en}) conjugated in the present, past and future tense: ${present(verb).join(", ")}.`,
  };
}

export default function VerbPage({ params }: { params: Promise<{ verb: string }> }) {
  // The content depends on the URL, so it streams in behind a placeholder and
  // every link to this route can share one prefetched shell.
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ verb: string }> }) {
  const { verb: id } = await params;
  const verb = BY_SLUG.get(id);
  if (!verb) notFound();
  const pair = verb.pair ? getVerb(verb.pair) : undefined;
  const group = presentGroup(verb);
  const you = present(verb)[1];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/grammar" className="hover:text-river-deep hover:underline">Grammar</Link>
        <span className="mx-2" aria-hidden>/</span>
        <Link href="/grammar/verbs" className="hover:text-river-deep hover:underline">Verb conjugator</Link>
      </nav>

      <header className="mt-5">
        <div className="flex items-center gap-2">
          <h1 lang="bs" className="bs !text-5xl font-semibold sm:!text-6xl">{verb.inf}</h1>
          <SpeakButton text={verb.inf} />
        </div>
        <p className="mt-2 text-2xl text-muted">{verb.en}</p>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-[0.9675rem]">
          <div>
            <dt className="text-muted">Present group</dt>
            <dd className="font-semibold">{group === "irregular" ? "Irregular" : <>{group} <span lang="bs" className="bs font-normal text-muted">({verb.p1})</span></>}</dd>
          </div>
          <div>
            <dt className="text-muted">Aspect</dt>
            <dd className="font-semibold">
              {verb.aspect === "impf" ? "Imperfective (ongoing or repeated)" : "Perfective (one completed act)"}
            </dd>
          </div>
          {pair && (
            <div>
              <dt className="text-muted">{pair.aspect === "pf" ? "Perfective partner" : "Imperfective partner"}</dt>
              <dd><Link href={`/grammar/verbs/${slug(pair.inf)}`} lang="bs" className="bs link text-lg font-semibold">{pair.inf}</Link></dd>
            </div>
          )}
          <div>
            <dt className="text-muted">Level</dt>
            <dd><span className="level">{verb.level}</span></dd>
          </div>
        </dl>
      </header>

      {/* The past table is about twice as tall as the others, so on wide screens it gets a column to itself. */}
      <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <ConjugationTable verb={verb} tense="present" caption="tense" />
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ConjugationTable verb={verb} tense="past" caption="tense" />
        </div>
        <ConjugationTable verb={verb} tense="future" caption="tense" />
      </div>

      {verb.aspect === "pf" && (
        <p className="mt-5 max-w-[68ch] rounded-xl border-l-4 border-lily bg-lily-tint px-4 py-3.5">
          <strong className="font-semibold">Perfective present.</strong> These present forms do not mean “right now”. They appear after words like{" "}
          <span lang="bs" className="bs font-medium">da, kad, ako</span>: <span lang="bs" className="bs font-medium">Kad {present(verb)[0]}{verb.refl ? " se" : ""}…</span>
        </p>
      )}

      <section className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl">Negative</h2>
          <ul className="panel mt-4 divide-y divide-line">
            {TENSES.map((tense) => (
              <li key={tense} className="flex items-baseline justify-between gap-4 px-4 py-3">
                <span className="text-muted">{tense === "present" ? "Present" : tense === "past" ? "Past" : "Future"}</span>
                <span lang="bs" className="bs text-right text-xl font-medium">
                  {standalone(verb, tense, 0, "m", true)}
                  {tense === "past" && <span className="text-muted"> / {standalone(verb, tense, 0, "f", true)}</span>}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted">Shown for <span lang="bs" className="bs">ja</span> (I). The other persons change the same way as in the tables above.</p>
        </div>
        <div>
          <h2 className="text-2xl">Asking a question</h2>
          <ul className="panel mt-4 divide-y divide-line">
            {verb.inf === "biti" ? (
              <>
                <li className="px-4 py-3"><span lang="bs" className="bs text-xl font-medium">Jesi li…?</span> <span className="ml-2 text-muted">Are you…?</span></li>
                <li className="px-4 py-3"><span lang="bs" className="bs text-xl font-medium">Da li si…?</span> <span className="ml-2 text-muted">Are you…?</span></li>
              </>
            ) : (
              <>
                <li className="px-4 py-3"><span lang="bs" className="bs text-xl font-medium">Da li {verb.refl ? "se " : ""}{you}?</span> <span className="ml-2 text-muted">with da li</span></li>
                <li className="px-4 py-3"><span lang="bs" className="bs text-xl font-medium">{you.charAt(0).toUpperCase() + you.slice(1)} li{verb.refl ? " se" : ""}?</span> <span className="ml-2 text-muted">verb + li</span></li>
              </>
            )}
          </ul>
          <p className="mt-2 text-sm text-muted">Shown for <span lang="bs" className="bs">ti</span> (you) in the present.</p>
        </div>
      </section>

      <section className="mt-14 max-w-3xl">
        <h2 className="mb-5 text-2xl">Practice</h2>
        <VerbDrill inf={verb.inf} />
      </section>
    </div>
  );
}
