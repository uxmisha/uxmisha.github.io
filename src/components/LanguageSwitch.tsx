"use client";

import { useEffect } from "react";
import { setLanguage, useLanguage, type Language } from "@/lib/i18n";

const options: { value: Language; label: string; name: string }[] = [
  { value: "en", label: "EN", name: "English" },
  { value: "es", label: "ESP", name: "Español" },
];

/** The "EN/ESP" toggle. The active language is dark, the other one gray. */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const language = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div
      role="group"
      aria-label="Language / Idioma"
      className={`flex items-center text-[15px] font-medium tracking-[0.08em] text-nav ${className}`}
    >
      {options.map((option, index) => (
        <span key={option.value} className="flex items-center">
          {index > 0 && <span aria-hidden>/</span>}
          <button
            type="button"
            lang={option.value}
            aria-label={option.name}
            aria-pressed={language === option.value}
            onClick={() => setLanguage(option.value)}
            className={`cursor-pointer px-1 py-2.5 transition-colors hover:text-primary ${
              language === option.value ? "text-nav" : "text-[#858585]"
            }`}
          >
            {option.label}
          </button>
        </span>
      ))}
    </div>
  );
}
