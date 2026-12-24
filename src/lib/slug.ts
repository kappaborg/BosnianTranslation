import { stripDiacritics } from "./text";

/** URL-safe id for a Bosnian word: "zvati se" -> "zvati-se", "učiti" -> "uciti". */
export function slug(word: string): string {
  return stripDiacritics(word).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
