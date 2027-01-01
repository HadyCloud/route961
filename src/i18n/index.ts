import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { useEffect } from "react";
import fr from "./locales/fr.json";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

export const SUPPORTED_LANGUAGES = ["fr", "en", "ar"] as const;
export type Lang = (typeof SUPPORTED_LANGUAGES)[number];

const STORAGE_KEY = "r961-lang";

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    en: { translation: en },
    ar: { translation: ar },
  },
  // The server always renders French; the client corrects to the visitor's
  // language right after mount (see applyDetectedLanguage) so SSR and the
  // first client render match and React doesn't throw a hydration mismatch.
  lng: "fr",
  fallbackLng: "fr",
  supportedLngs: SUPPORTED_LANGUAGES as unknown as string[],
  interpolation: { escapeValue: false },
});

/** Keep <html lang> and <html dir> in step with the language (Arabic reads right to left). */
export function syncDocumentLanguage(lng: string) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lng;
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
}

export function applyDetectedLanguage() {
  if (typeof window === "undefined") return;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (SUPPORTED_LANGUAGES as readonly string[]).includes(stored)) {
      if (stored !== i18n.language) void i18n.changeLanguage(stored);
      return;
    }
    const browserLang = (navigator.language || "fr").slice(0, 2).toLowerCase();
    const matched = (SUPPORTED_LANGUAGES as readonly string[]).includes(browserLang)
      ? (browserLang as Lang)
      : "fr";
    // Nothing is stored here: only a language the visitor picks is remembered (see /mentions-legales).
    if (matched !== i18n.language) void i18n.changeLanguage(matched);
  } catch {
    // localStorage unavailable (private mode, etc.): stay on default "fr".
  }
}

/**
 * Call from each page component. Route components are code-split and hydrate after the
 * root layout, so switching language from the root would make a page hydrate with text
 * that differs from the French server HTML. A page's own effect runs once it has hydrated.
 */
export function useDetectedLanguage() {
  useEffect(() => {
    applyDetectedLanguage();
  }, []);
}

export function setLanguage(lang: Lang) {
  void i18n.changeLanguage(lang);
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore
  }
}

export default i18n;
