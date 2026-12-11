import { en, type Copy } from "./en";
import { ru } from "./ru";

export type Lang = "en" | "ru";

export const languages: Lang[] = ["en", "ru"];

export const copy: Record<Lang, Copy> = { en, ru };

export function getCopy(lang: Lang): Copy {
  return copy[lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "ru" : "en";
}
