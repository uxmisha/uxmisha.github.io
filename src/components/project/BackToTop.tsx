"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";

/** Faint arrow in the lower right corner, shown after the opening section scrolls away. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const t = useT();

  useEffect(() => {
    const update = () => {
      // The title band that opens every project page. Looked up each time, as pages swap it.
      const intro = document.querySelector("main header");
      setVisible(!!intro && intro.getBoundingClientRect().bottom <= 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function scrollToTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t("Back to top", "Volver arriba")}
      className={`fixed bottom-4 right-4 z-40 flex size-10 cursor-pointer items-center justify-center rounded-full border border-primary/20 bg-white/70 text-primary/70 shadow-sm backdrop-blur-sm transition-[opacity,visibility,color,background-color] duration-300 hover:bg-white hover:text-primary motion-reduce:transition-none md:bottom-6 md:right-6 ${
        visible ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <svg
        aria-hidden
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
