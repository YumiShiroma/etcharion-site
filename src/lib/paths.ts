import type { Lang } from "../i18n";

export const base = import.meta.env.BASE_URL;

const site = import.meta.env.SITE ?? "http://localhost:4321";

/** A page path with the GitHub Pages base and language prefix. */
export function path(lang: Lang, slug = ""): string {
  const prefix = lang === "ru" ? "ru/" : "";
  const tail = slug ? `${slug}/` : "";
  return `${base}${prefix}${tail}`;
}

/** A file in `public/`, prefixed with the Pages base. */
export function asset(name: string): string {
  return `${base}${name.replace(/^\/+/, "")}`;
}

/** Absolute URL for canonical, Open Graph and hreflang tags. */
export function absolute(lang: Lang, slug = ""): string {
  return new URL(path(lang, slug), site).href;
}

/** Absolute URL for a file in `public/`. */
export function absoluteAsset(name: string): string {
  return new URL(asset(name), site).href;
}

export function isCurrent(current: string, slug: string): boolean {
  return current === slug;
}
