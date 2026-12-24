import { Suspense } from "react";
import { PageSkeleton } from "@/components/page-skeleton";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PracticeLauncher } from "@/components/exercise/launcher";
import { Blocks, slugify } from "@/components/grammar/blocks";
import { nextInCourse } from "@/content/course";
import { TOPIC_BY_ID, TOPICS } from "@/content/grammar";

export function generateStaticParams() {
  return TOPICS.map((topic) => ({ topic: topic.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const { topic: id } = await params;
  const topic = TOPIC_BY_ID.get(id);
  if (!topic) return {};
  return { title: `${topic.title} (${topic.bsTitle})`, description: topic.summary };
}

export default function GrammarTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  // The content depends on the URL, so it streams in behind a placeholder and
  // every link to this route can share one prefetched shell.
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ topic: string }> }) {
  const { topic: id } = await params;
  const topic = TOPIC_BY_ID.get(id);
  if (!topic) notFound();

  const index = TOPICS.indexOf(topic);
  const prev = TOPICS[index - 1];
  const next = TOPICS[index + 1];
  const headings = topic.blocks.filter((block) => block.k === "h");

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:pt-12">
      <nav aria-label="Breadcrumb" className="no-print text-sm text-muted">
        <Link href="/grammar" className="hover:text-river-deep hover:underline">Grammar</Link>
        <span className="mx-2" aria-hidden>/</span>
        <span>{topic.group}</span>
      </nav>

      <header className="mt-4 max-w-3xl">
        <p className="flex items-center gap-3">
          <span className="level">{topic.level}</span>
          <span lang="bs" className="bs text-xl italic text-muted">{topic.bsTitle}</span>
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{topic.title}</h1>
        <p className="mt-4 text-xl text-muted">{topic.summary}</p>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <article className="min-w-0">
          <Blocks blocks={topic.blocks} />

          <section id="practice" className="mt-14 scroll-mt-24">
            <h2 className="mb-5 text-2xl">Practice</h2>
            <PracticeLauncher
              exercises={topic.exercises}
              sessionKey={`grammar:${topic.id}`}
              title={`Practise: ${topic.title.toLowerCase()}`}
              exit={{ href: "/grammar", label: "All grammar lessons" }}
              next={nextInCourse(`grammar:${topic.id}`) ?? (next ? { href: `/grammar/${next.id}`, label: `Next: ${next.title}` } : undefined)}
            />
          </section>

          <nav aria-label="More lessons" className="no-print mt-14 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            {prev ? (
              <Link href={`/grammar/${prev.id}`} className="group rounded-xl p-3 hover:bg-river-tint">
                <span className="flex items-center gap-1.5 text-sm text-muted"><ArrowLeft className="size-4" aria-hidden /> Previous</span>
                <span className="mt-1 block font-semibold group-hover:text-river-deep">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/grammar/${next.id}`} className="group rounded-xl p-3 text-right hover:bg-river-tint">
                <span className="flex items-center justify-end gap-1.5 text-sm text-muted">Next <ArrowRight className="size-4" aria-hidden /></span>
                <span className="mt-1 block font-semibold group-hover:text-river-deep">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="no-print hidden lg:block">
          <div className="sticky top-24">
            <h2 className="text-sm font-semibold text-muted">In this lesson</h2>
            <ul className="mt-3 space-y-2 border-l-2 border-line">
              {headings.map((block) => (
                <li key={block.text}>
                  <a href={`#${slugify(block.text)}`} className="-ml-0.5 block border-l-2 border-transparent pl-4 text-[0.9375rem] hover:border-river hover:text-river-deep">
                    {block.text}
                  </a>
                </li>
              ))}
              <li>
                <a href="#practice" className="-ml-0.5 block border-l-2 border-transparent pl-4 text-[0.9375rem] font-semibold text-river-deep hover:border-river">
                  Practice ({topic.exercises.length})
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
