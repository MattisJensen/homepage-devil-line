export const languages = ["de", "en"] as const;
export type Language = (typeof languages)[number];
export const defaultLanguage: Language = "de";

export function normalizePathname(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/";
}

export function localizedPath(lang: Language, path = "/"): string {
  const pathname = normalizePathname(path.startsWith("/") ? path : `/${path}`);
  return pathname === "/" ? `/${lang}` : `/${lang}${pathname}`;
}

export function switchLanguagePath(pathname: string, targetLang: Language): string {
  const [, prefix, ...segments] = normalizePathname(pathname).split("/");
  const path = languages.some((lang) => lang === prefix) ? segments.join("/") : "/";
  return localizedPath(targetLang, path);
}

export function getStaticLangPaths() {
  return languages.map((lang) => ({ params: { lang }, props: { lang } }));
}
