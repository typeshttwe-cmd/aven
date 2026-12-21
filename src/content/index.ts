import { ro, type Dictionary } from "./ro";

const dictionaries = { ro } satisfies Record<string, Dictionary>;

export type Locale = keyof typeof dictionaries;

export const defaultLocale: Locale = "ro";

export function getContent(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale];
}

export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export type { Dictionary };
