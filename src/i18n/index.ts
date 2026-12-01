import de from "./translations/de";
import en from "./translations/en";
import type { Language } from "./routes";

export * from "./routes";

export const languageNames: Record<Language, string> = {
  de: "Deutsch",
  en: "English",
};

const translations: Record<Language, typeof de> = { de, en };

export function t(lang: Language) {
  return translations[lang];
}
