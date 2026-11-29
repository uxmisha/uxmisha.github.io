"use client";

import { useSyncExternalStore } from "react";

export type Language = "en" | "es";

const STORAGE_KEY = "language";
const listeners = new Set<() => void>();
let current: Language | undefined;

/** The saved choice. Storage can be unavailable, for example in some private modes. */
function read(): Language {
  if (!current) {
    try {
      current = localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "es";
    } catch {
      current = "es";
    }
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLanguage(language: Language) {
  current = language;
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The choice still applies until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

/** Spanish by default, also in the static HTML; a saved English choice applies on load. */
export function useLanguage() {
  return useSyncExternalStore(subscribe, read, (): Language => "es");
}

/** Returns `t(english, spanish)`, which picks the version for the current language. */
export function useT() {
  const language = useLanguage();
  return <T,>(en: T, es: T): T => (language === "es" ? es : en);
}
