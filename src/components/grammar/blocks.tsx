import { Lightbulb } from "lucide-react";
import { Bs, Prose } from "@/components/markup";
import { SpeakButton } from "@/components/speak-button";
import { NOUN_BY_NOM } from "@/lib/nouns";
import type { Block } from "@/lib/types";
import { getVerb } from "@/lib/verbs";
import { ConjugationTable, DeclensionTable } from "./tables";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Renders the explanation part of a grammar lesson. */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-lesson">
      {blocks.map((block, index) => {
        switch (block.k) {
          case "h":
            return <h2 key={index} id={slugify(block.text)}>{block.text}</h2>;
          case "p":
            return <p key={index}><Prose>{block.text}</Prose></p>;
          case "tip":
            return (
              <aside key={index} className="avoid-break flex max-w-[68ch] gap-3 rounded-xl border-l-4 border-lily bg-lily-tint px-4 py-3.5">
                <Lightbulb className="mt-1 size-5 shrink-0 text-lily-ink" aria-hidden />
                <p>
                  {block.title && <strong className="mr-1.5 font-semibold">{block.title}.</strong>}
                  <Prose>{block.text}</Prose>
                </p>
              </aside>
            );
          case "examples":
            return (
              <ul key={index} className="panel avoid-break divide-y divide-line">
                {block.items.map((item) => (
                  <li key={item.bs} className="flex items-start gap-2 px-4 py-3">
                    <div className="min-w-0 flex-1">
                      <Bs as="p" className="text-xl">{item.bs}</Bs>
                      <p className="text-muted">
                        {item.en}
                        {item.note && <span className="ml-2 text-sm italic">({item.note})</span>}
                      </p>
                    </div>
                    <SpeakButton text={item.bs} className="no-print" />
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={index} className="panel avoid-break relative overflow-x-auto">
                <table className="gtable">
                  {block.caption && <caption className="border-b border-line px-4 py-3 text-left font-semibold">{block.caption}</caption>}
                  <thead>
                    <tr>{block.head.map((cell, i) => <th key={i} scope="col">{cell}</th>)}</tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c}>
                            {block.bsCols?.includes(c) ? <Bs className="text-[1.1rem] text-ink">{cell}</Bs> : <Prose>{cell}</Prose>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "conj": {
            const verb = getVerb(block.verb);
            return verb ? <ConjugationTable key={index} verb={verb} tense={block.tense} /> : null;
          }
          case "decl": {
            const noun = NOUN_BY_NOM.get(block.noun);
            return noun ? <DeclensionTable key={index} noun={noun} /> : null;
          }
        }
      })}
    </div>
  );
}
