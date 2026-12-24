import { Suspense } from "react";
import { PageSkeleton } from "@/components/page-skeleton";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PracticeLauncher } from "@/components/exercise/launcher";
import { DialogueLines } from "@/components/learn/dialogue-lines";
import { nextInCourse } from "@/content/course";
import { dialogues } from "@/content/dialogues";

const BY_ID = new Map(dialogues.map((dialogue) => [dialogue.id, dialogue]));

export function generateStaticParams() {
  return dialogues.map((dialogue) => ({ id: dialogue.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const dialogue = BY_ID.get(id);
  if (!dialogue) return {};
  return { title: `${dialogue.title} (${dialogue.bsTitle}): Bosnian dialogue`, description: dialogue.setting };
}

export default function DialoguePage({ params }: { params: Promise<{ id: string }> }) {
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
  const dialogue = BY_ID.get(id);
  if (!dialogue) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 lg:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/learn" className="hover:text-river-deep hover:underline">Course</Link>
        <span className="mx-2" aria-hidden>/</span>
        <span>Dialogue</span>
      </nav>
      <header className="mt-4">
        <p className="flex items-center gap-3">
          <span className="level">{dialogue.level}</span>
          <span lang="bs" className="bs text-xl italic text-muted">{dialogue.bsTitle}</span>
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{dialogue.title}</h1>
        <p className="mt-4 text-xl text-muted">{dialogue.setting}</p>
      </header>

      <section className="mt-8">
        <DialogueLines lines={dialogue.lines} />
      </section>

      {dialogue.notes && dialogue.notes.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl">Worth noticing</h2>
          <dl className="panel mt-4 divide-y divide-line">
            {dialogue.notes.map(([bs, en]) => (
              <div key={bs} className="grid gap-x-6 px-4 py-3 sm:grid-cols-[2fr_3fr]">
                <dt lang="bs" className="bs text-lg font-medium">{bs}</dt>
                <dd className="text-muted">{en}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="mt-12">
        <h2 className="mb-5 text-2xl">Check what you understood</h2>
        <PracticeLauncher
          exercises={dialogue.exercises}
          sessionKey={`dialogue:${dialogue.id}`}
          title="Dialogue practice"
          blurb={`${dialogue.exercises.length} questions about the dialogue and the sentences in it.`}
          exit={{ href: "/learn", label: "Back to the course" }}
          next={nextInCourse(`dialogue:${dialogue.id}`)}
        />
      </section>
    </div>
  );
}
