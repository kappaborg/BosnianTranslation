import type { MetadataRoute } from "next";
import { articles } from "@/content/culture";
import { dialogues } from "@/content/dialogues";
import { TOPICS } from "@/content/grammar";
import { places } from "@/content/places";
import { LESSONS as TURKISH_LESSONS } from "@/content/turkish/course";
import { DECKS } from "@/content/vocab";
import { SITE } from "@/lib/site";
import { slug } from "@/lib/slug";
import { VERBS } from "@/lib/verbs";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({ url: `${SITE.url}${path}`, priority });
  return [
    page("", 1),
    ...["/learn", "/grammar", "/vocabulary", "/practice"].map((path) => page(path, 0.9)),
    ...["/grammar/verbs", "/grammar/nouns", "/phrasebook", "/translator", "/explore", "/teach"].map((path) => page(path, 0.8)),
    ...TOPICS.map((topic) => page(`/grammar/${topic.id}`, 0.8)),
    ...DECKS.map((deck) => page(`/vocabulary/${deck.id}`, 0.6)),
    ...dialogues.map((dialogue) => page(`/learn/dialogue/${dialogue.id}`, 0.6)),
    ...places.map((place) => page(`/explore/places/${place.id}`, 0.5)),
    ...articles.map((article) => page(`/explore/culture/${article.id}`, 0.5)),
    ...VERBS.map((verb) => page(`/grammar/verbs/${slug(verb.inf)}`, 0.4)),
    page("/turkish", 0.9),
    ...["/turkish/learn", "/turkish/grammar", "/turkish/vocabulary", "/turkish/typing"].map((path) => page(path, 0.8)),
    ...TURKISH_LESSONS.map((lesson) => page(`/turkish/learn/${lesson.id}`, 0.6)),
  ];
}
