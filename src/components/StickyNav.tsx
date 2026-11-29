"use client";

import { useEffect, useState } from "react";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { NavItems } from "./NavItems";

/** Desktop bar that slides in once the page header has scrolled out of view. */
export function StickyNav({ watchId }: { watchId: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(watchId);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, [watchId]);

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 hidden h-(--nav-height) items-center justify-between bg-linear-to-r from-lavender to-cream pl-[5.5vw] pr-[3.5vw] transition-[translate,visibility] duration-300 motion-reduce:transition-none md:flex ${
        visible ? "visible translate-y-0" : "invisible -translate-y-full"
      }`}
    >
      <a href="#home" className="mr-auto">
        <Logo className="h-auto w-9" />
      </a>
      <nav aria-label="Fixed">
        <ul className="flex items-center gap-x-8 lg:gap-x-12 xl:gap-x-[78px]">
          <NavItems itemClass="whitespace-nowrap text-[15px] font-medium leading-[34px] tracking-[0.08em] text-nav" />
        </ul>
      </nav>
      <LanguageSwitch className="ml-6 lg:ml-12" />
    </div>
  );
}
