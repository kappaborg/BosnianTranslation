import { NextResponse } from "next/server";

/**
 * Translation proxy. Uses the free MyMemory API (no key, about 5,000
 * characters a day per visitor IP), so requests are kept short.
 */
const LANGS = new Set(["bs", "en", "tr", "de", "fr", "es", "it", "nl", "sv", "ar"]);
const MAX_CHARS = 500;

export async function POST(request: Request) {
  let body: { text?: unknown; from?: unknown; to?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send JSON with text, from and to." }, { status: 400 });
  }
  const text = typeof body.text === "string" ? body.text.trim() : "";
  const from = typeof body.from === "string" ? body.from : "en";
  const to = typeof body.to === "string" ? body.to : "bs";

  if (!text) return NextResponse.json({ error: "There is nothing to translate yet." }, { status: 400 });
  if (text.length > MAX_CHARS) {
    return NextResponse.json({ error: `Keep it under ${MAX_CHARS} characters. Translate longer texts a paragraph at a time.` }, { status: 400 });
  }
  if (!LANGS.has(from) || !LANGS.has(to) || from === to) {
    return NextResponse.json({ error: "Choose two different supported languages." }, { status: 400 });
  }

  const params = new URLSearchParams({ q: text, langpair: `${from}|${to}`, mt: "1" });
  try {
    const response = await fetch(`https://api.mymemory.translated.net/get?${params}`, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) {
      return NextResponse.json({ error: "The translation service is not responding. Try again in a moment." }, { status: 502 });
    }
    const data = (await response.json()) as { responseStatus?: number | string; responseData?: { translatedText?: string }; responseDetails?: string };
    const translated = data.responseData?.translatedText;
    if (Number(data.responseStatus) === 429 || /LIMIT|QUOTA/i.test(translated ?? "")) {
      return NextResponse.json({ error: "The free daily translation limit has been reached. It resets tomorrow." }, { status: 429 });
    }
    if (!translated || Number(data.responseStatus) !== 200) {
      return NextResponse.json({ error: "No translation came back for that text." }, { status: 502 });
    }
    return NextResponse.json({ translatedText: translated });
  } catch {
    return NextResponse.json({ error: "Could not reach the translation service. Check your connection and try again." }, { status: 502 });
  }
}
