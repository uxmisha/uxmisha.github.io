"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/i18n";

/** Same order as the home page cards. The last project leads back to the first. */
const projects = [
  { href: "/projects/sidsel-thomsen", name: "Sidsel Thomsen" },
  { href: "/projects/globalingua", name: "Globalingua Academy" },
  { href: "/projects/metro-almacen", name: "Metro Almacén" },
];

/** "View next project" link that closes every project page. */
export function NextProject() {
  const pathname = usePathname();
  const t = useT();
  const index = projects.findIndex((project) => project.href === pathname);
  if (index < 0) return null;
  const next = projects[(index + 1) % projects.length];

  return (
    <nav
      aria-label={t("Next project", "Siguiente proyecto")}
      className="bg-[#f9f9f9] px-6 py-3 text-center"
    >
      <Link
        href={next.href}
        title={next.name}
        className="group inline-flex items-center gap-1.5 py-2.5 text-[14px] font-medium tracking-[0.05em] text-muted transition-colors hover:text-primary"
      >
        {t("View next project", "Ver siguiente proyecto")}
        <span
          aria-hidden
          className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
        >
          →
        </span>
      </Link>
    </nav>
  );
}
