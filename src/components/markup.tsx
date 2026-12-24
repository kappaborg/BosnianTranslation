import { Fragment, type ReactNode } from "react";
import type { TargetLang } from "@/lib/types";

/**
 * Text in the language being taught (Bosnian unless `lang` says otherwise), set in the serif.
 * `*radim*` marks the form being taught with a stroke of marker.
 */
export function Bs({ children, className = "", as: Tag = "span", lang = "bs" }: { children: string; className?: string; as?: "span" | "p" | "div"; lang?: TargetLang }) {
  const parts = children.split(/\*([^*]+)\*/g);
  return (
    <Tag lang={lang} className={`bs ${className}`}>
      {parts.map((part, i) => (i % 2 ? <mark key={i} className="hl">{part}</mark> : <Fragment key={i}>{part}</Fragment>))}
    </Tag>
  );
}

/** English prose with inline Bosnian (or `lang`) in {braces} and **bold**. */
export function Prose({ children, lang = "bs" }: { children: string; lang?: TargetLang }): ReactNode {
  const out: ReactNode[] = [];
  const re = /\{([^}]+)\}|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(children))) {
    if (m.index > last) out.push(children.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(<span key={key++} lang={lang} className="bs font-medium text-river-deep">{m[1]}</span>);
    } else {
      out.push(<strong key={key++} className="font-semibold">{m[2]}</strong>);
    }
    last = m.index + m[0].length;
  }
  if (last < children.length) out.push(children.slice(last));
  return <>{out}</>;
}

/** Strip the markup, for plain-text uses such as speech and print keys. */
export function plain(text: string): string {
  return text.replace(/\*\*?|[{}]/g, "");
}
