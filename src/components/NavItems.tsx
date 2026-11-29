"use client";

import { useT } from "@/lib/i18n";
import { site } from "@/lib/site";

const links = [
  { en: "About me", es: "Sobre mí", href: "#about" },
  { en: "Projects", es: "Proyectos", href: "#projects" },
  { en: "Contact", es: "Contacto", href: "#contact" },
];

/** The `<li>` items shared by the page header, the fixed bar and the mobile menu. */
export function NavItems({ itemClass, onSelect }: { itemClass: string; onSelect?: () => void }) {
  const t = useT();
  const cvLabel = t("Download CV", "Descargar CV");
  const linkClass = `${itemClass} transition-colors hover:text-primary`;

  return (
    <>
      <li>
        <a
          href="#home"
          aria-label={t("Home", "Inicio")}
          onClick={onSelect}
          className={`${itemClass} flex items-center`}
        >
          <img src="/images/home.svg" alt="" width={24} height={24} />
        </a>
      </li>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} onClick={onSelect} className={linkClass}>
            {t(link.en, link.es)}
          </a>
        </li>
      ))}
      <li>
        {site.cvUrl ? (
          <a
            href={site.cvUrl}
            target="_blank"
            rel="noreferrer"
            onClick={onSelect}
            className={linkClass}
          >
            {cvLabel}
          </a>
        ) : (
          <span className={itemClass}>{cvLabel}</span>
        )}
      </li>
    </>
  );
}
