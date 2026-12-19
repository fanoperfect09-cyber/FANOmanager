import fr from "./dictionaries/fr.json";
import en from "./dictionaries/en.json";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export type Dictionary = typeof fr;

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

// Remplace {n}, {total}... dans un texte du dictionnaire.
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
}
