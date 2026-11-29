"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { NavItems } from "./NavItems";

/** Fixed bar with a three-line menu button, shown below the `md` breakpoint. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const t = useT();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    // Close if the window grows into the desktop layout.
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onChange = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const bar = "absolute left-0 h-0.5 w-6 rounded-full bg-nav transition-all duration-200";

  return (
    <div className="sticky top-0 z-50 md:hidden">
      {/* Tapping outside the menu closes it. */}
      {open && <div aria-hidden className="fixed inset-0 bg-black/20" onClick={close} />}

      <div className="relative flex h-(--nav-height) items-center justify-between bg-linear-to-r from-lavender to-cream px-6">
        <a href="#home" onClick={close} className="mr-auto">
          <Logo className="h-auto w-9" />
        </a>
        <LanguageSwitch className="mr-4" />
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("Close menu", "Cerrar menú") : t("Open menu", "Abrir menú")}
          onClick={() => setOpen(!open)}
          className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center"
        >
          <span aria-hidden className="relative block h-[18px] w-6">
            <span className={`${bar} ${open ? "top-2 rotate-45" : "top-0"}`} />
            <span className={`${bar} top-2 ${open ? "opacity-0" : ""}`} />
            <span className={`${bar} ${open ? "top-2 -rotate-45" : "top-4"}`} />
          </span>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label={t("Mobile", "Móvil")}
        hidden={!open}
        className="absolute inset-x-0 top-full bg-linear-to-r from-lavender to-cream px-6 pb-5 shadow-lg"
      >
        <ul className="flex flex-col">
          <NavItems
            itemClass="block py-2.5 text-[16px] font-medium tracking-[0.08em] text-nav"
            onSelect={close}
          />
        </ul>
      </nav>
    </div>
  );
}
