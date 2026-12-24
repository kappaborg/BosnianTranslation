import { Suspense } from "react";
import { PageSkeleton } from "@/components/page-skeleton";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PracticeLauncher } from "@/components/exercise/launcher";
import { Prose } from "@/components/markup";
import { ARTICLE_BY_ID, articles } from "@/content/culture";

export function generateStaticParams() {
  return articles.map((article) => ({ id: article.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const article = ARTICLE_BY_ID.get(id);
  return article ? { title: `${article.title} (${article.bsTitle})`, description: article.blurb } : {};
}

export default function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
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
  const article = ARTICLE_BY_ID.get(id);
  if (!article) notFound();
  const index = articles.indexOf(article);
  const next = articles[(index + 1) % articles.length];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/explore" className="hover:text-river-deep hover:underline">Explore</Link>
        <span className="mx-2" aria-hidden>/</span>
        <span>Culture</span>
      </nav>
      <header className="mt-4 max-w-3xl">
        <p lang="bs" className="bs text-xl italic text-muted">{article.bsTitle}</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">{article.title}</h1>
        <p className="mt-4 text-xl text-muted">{article.blurb}</p>
        <p className="mt-2 text-sm text-muted">{article.minutes} minute read</p>
      </header>

      <div className="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <article className="prose-lesson min-w-0">
          {article.sections.map((section, i) => (
            <section key={section.heading} className={i ? "!mt-10" : ""}>
              <h2 className="text-2xl">{section.heading}</h2>
              <div className="mt-4 space-y-4">
                {section.body.map((paragraph) => <p key={paragraph} className="max-w-[68ch]"><Prose>{paragraph}</Prose></p>)}
              </div>
              {section.list && (
                <dl className="panel mt-5 divide-y divide-line">
                  {section.list.map((item) => (
                    <div key={item.term} className="grid gap-x-6 px-4 py-3 sm:grid-cols-[11rem_minmax(0,1fr)]">
                      <dt className="font-semibold"><Prose>{item.term}</Prose></dt>
                      <dd className="text-muted"><Prose>{item.text}</Prose></dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
          ))}
        </article>

        <aside>
          <div className="lg:sticky lg:top-24">
            <h2 className="text-xl">Words from this essay</h2>
            <dl className="panel mt-3 divide-y divide-line">
              {article.words.map(([bs, en]) => (
                <div key={bs} className="px-4 py-2.5">
                  <dt lang="bs" className="bs text-lg font-medium">{bs}</dt>
                  <dd className="text-[0.9675rem] text-muted">{en}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="mb-5 text-2xl">Did it stick?</h2>
        <PracticeLauncher
          exercises={article.quiz}
          sessionKey={`culture:${article.id}`}
          title={`Quiz: ${article.title}`}
          blurb={`${article.quiz.length} questions about what you just read.`}
          exit={{ href: "/explore", label: "Back to Explore" }}
          next={{ href: `/explore/culture/${next.id}`, label: `Next: ${next.title}` }}
        />
      </section>
    </div>
  );
}
