"use client";

import { ArrowLeftRight, Check, Copy, LoaderCircle, Trash2 } from "lucide-react";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { SpecialKeys } from "@/components/exercise/special-keys";
import { SpeakButton } from "@/components/speak-button";
import { analyze } from "@/lib/analyze";

const LANGS = [
  { id: "bs", label: "Bosnian" },
  { id: "en", label: "English" },
  { id: "tr", label: "Turkish" },
  { id: "de", label: "German" },
  { id: "fr", label: "French" },
  { id: "es", label: "Spanish" },
  { id: "it", label: "Italian" },
  { id: "nl", label: "Dutch" },
  { id: "sv", label: "Swedish" },
  { id: "ar", label: "Arabic" },
];
const MAX = 500;

export function Translator() {
  const [from, setFrom] = useState("en");
  const [to, setTo] = useState("bs");
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);

  const translate = async () => {
    if (!text.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, from, to }),
      });
      const data = (await response.json()) as { translatedText?: string; error?: string };
      if (!response.ok || !data.translatedText) {
        setError(data.error ?? "The translation did not come through. Try again.");
        setResult("");
      } else {
        setResult(data.translatedText);
      }
    } catch {
      setError("Could not reach the translator. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
    if (result) {
      setText(result);
      setResult(text);
    }
  };

  const bosnian = to === "bs" ? result : from === "bs" ? text : "";
  const notes = useMemo(() => (bosnian ? analyze(bosnian) : []), [bosnian]);

  const select = (value: string, onChange: (next: string) => void, other: string, label: string) => (
    <label className="block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => {
          if (event.target.value === other) swap();
          else onChange(event.target.value);
        }}
        className="rounded-lg border-[1.5px] border-line bg-surface px-3 py-2 font-semibold"
      >
        {LANGS.map((lang) => <option key={lang.id} value={lang.id}>{lang.label}</option>)}
      </select>
    </label>
  );

  return (
    <div>
      <div className="panel overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="border-b border-line p-4 sm:p-5 md:border-b-0 md:border-r">
            <div className="flex items-center justify-between gap-2">
              {select(from, setFrom, to, "Translate from")}
              <button type="button" onClick={swap} className="btn btn-quiet btn-sm md:hidden" aria-label="Swap languages">
                <ArrowLeftRight className="size-5" aria-hidden />
              </button>
            </div>
            <textarea
              ref={ref}
              value={text}
              onChange={(event) => setText(event.target.value.slice(0, MAX))}
              onKeyDown={(event) => {
                if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) translate();
              }}
              rows={6}
              lang={from}
              dir={from === "ar" ? "rtl" : "ltr"}
              spellCheck={false}
              aria-label="Text to translate"
              placeholder={from === "bs" ? "Upišite tekst…" : "Type or paste text…"}
              className={`mt-3 w-full resize-none bg-transparent text-xl leading-relaxed placeholder:text-muted/70 focus:outline-none ${from === "bs" ? "bs" : ""}`}
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              {from === "bs" ? <SpecialKeys target={ref} onInsert={(value) => setText(value.slice(0, MAX))} /> : <span />}
              <div className="flex items-center gap-2">
                <span className="text-sm tabular-nums text-muted">{text.length}/{MAX}</span>
                {text && (
                  <button type="button" className="btn btn-quiet btn-sm !px-2" onClick={() => { setText(""); setResult(""); setError(""); }} aria-label="Clear the text">
                    <Trash2 className="size-4" aria-hidden />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="bg-sunken/50 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button type="button" onClick={swap} className="btn btn-quiet btn-sm hidden !px-2 md:inline-flex" aria-label="Swap languages">
                  <ArrowLeftRight className="size-5" aria-hidden />
                </button>
                {select(to, setTo, from, "Translate to")}
              </div>
              {result && (
                <div className="flex items-center">
                  {to === "bs" && <SpeakButton text={result} />}
                  <button
                    type="button"
                    className="btn btn-quiet btn-sm !px-2"
                    aria-label="Copy the translation"
                    onClick={async () => {
                      await navigator.clipboard.writeText(result);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1500);
                    }}
                  >
                    {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                  </button>
                </div>
              )}
            </div>
            <div className="mt-3 min-h-[9.5rem]" aria-live="polite">
              {error ? (
                <p className="rounded-xl bg-madder-tint px-4 py-3 text-madder">{error}</p>
              ) : result ? (
                <>
                  <p lang={to} dir={to === "ar" ? "rtl" : "ltr"} className={`text-xl leading-relaxed ${to === "bs" ? "bs" : ""}`}>{result}</p>
                  {result.trim().toLowerCase() === text.trim().toLowerCase() && (
                    <p className="mt-4 rounded-xl bg-lily-tint px-4 py-3 text-sm">
                      This came back unchanged. If the text is already in {LANGS.find((lang) => lang.id === to)?.label ?? "that language"},{" "}
                      <button type="button" className="link font-semibold" onClick={() => { setFrom(to); setTo(from); setResult(""); }}>
                        switch the direction
                      </button>{" "}
                      and translate again.
                    </p>
                  )}
                </>
              ) : (
                <p className="text-xl text-muted/70">The translation appears here.</p>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-5">
          <p className="text-sm text-muted">Machine translation. Good for the gist; check anything important with a speaker.</p>
          <button type="button" className="btn btn-primary" onClick={translate} disabled={!text.trim() || busy}>
            {busy && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
            {busy ? "Translating" : "Translate"}
          </button>
        </div>
      </div>

      {notes.length > 0 && (
        <section className="mt-10" aria-labelledby="notes-h">
          <h2 id="notes-h" className="text-2xl">What the Bosnian is made of</h2>
          <p className="mt-1 text-muted">Forms from the course that appear in this text. Select one to see its full table.</p>
          <ul className="panel mt-4 divide-y divide-line">
            {notes.map((note, index) => (
              <li key={index}>
                <Link href={note.href} className="grid gap-x-6 px-4 py-3 hover:bg-river-tint sm:grid-cols-[10rem_minmax(0,1fr)] sm:px-5">
                  <span lang="bs" className="bs text-xl font-semibold">{note.form}</span>
                  <span className="text-muted">{note.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
