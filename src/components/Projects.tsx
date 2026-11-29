"use client";

import Image from "next/image";
import Link from "next/link";
import { useT } from "@/lib/i18n";
import { BrushDivider } from "./BrushDivider";

type Localized<T> = { en: T; es: T };

type Project = {
  title: [string, string];
  services: Localized<string[]>;
  image: string;
  alt: Localized<string>;
  /** Framing of the image inside its 364 × 244 window, as set in Figma. */
  position: string;
  /** Detail page. Cards without one are not clickable. */
  href?: string;
};

const projects: Project[] = [
  {
    title: ["SIDSEL", "THOMSEN"],
    services: {
      en: ["WooCommerce Development", "Product Merchandising", "AI Campaign Imagery"],
      es: ["Desarrollo en WooCommerce", "Merchandising de productos", "Imágenes de campaña con IA"],
    },
    image: "/images/project-sidsel.webp",
    alt: { en: "Model wearing strawberry-print pyjamas", es: "Modelo con pijama estampado de fresas" },
    position: "object-top",
    href: "/projects/sidsel-thomsen",
  },
  {
    title: ["Globalingua", "Academy"],
    services: {
      en: ["UX/UI Design", "Front-End Development", "Logo Design"],
      es: ["Diseño UX/UI", "Desarrollo front-end", "Diseño de logo"],
    },
    image: "/images/project-globalingua.webp",
    alt: {
      en: "Hanging globe with a speech bubble icon",
      es: "Globo colgante con el icono de un bocadillo de diálogo",
    },
    position: "object-center",
    href: "/projects/globalingua",
  },
  {
    title: ["APP B2B", "Metro Almacén"],
    services: {
      en: ["UX Specialist", "Mobile App Design", "B2B E-commerce"],
      es: ["Especialista UX", "Diseño de app móvil", "E-commerce B2B"],
    },
    image: "/images/project-metro.webp",
    href: "/projects/metro-almacen",
    alt: {
      en: "Yellow shopping basket full of groceries",
      es: "Cesta de compra amarilla llena de productos",
    },
    position: "object-center",
  },
];

/* Card measurements are in cqw (443px = 100cqw) so each card scales as one piece. */
function ProjectCard({ title, services, image, alt, position, href }: Project) {
  const t = useT();

  return (
    <article
      className={`@container relative w-full ${
        href
          ? "transition duration-300 hover:-translate-y-1 hover:drop-shadow-xl motion-reduce:transform-none motion-reduce:transition-none"
          : ""
      }`}
    >
      <div className="h-full rounded-[12px] border-[1.5px] border-primary/30 shadow-[0_10px_30px_-12px] shadow-primary/25 bg-linear-to-b from-[#d8dfff] to-[#fef7df] pb-[7cqw] pl-[8.13cqw] pr-[7cqw] pt-[8.58cqw]">
        <div className="relative aspect-[364/244] w-[82.17cqw] overflow-hidden rounded-[12px] bg-[#afbdff]">
          <Image
            src={image}
            alt={t(alt.en, alt.es)}
            fill
            sizes="(max-width: 1023px) 320px, 300px"
            className={`object-cover ${position}`}
          />
        </div>
        <h3 className="mt-[3.6cqw] font-condensed text-[length:8.4cqw] font-bold leading-[1.2] tracking-[0.05em] text-black">
          {href ? (
            /* The pseudo-element makes the whole card clickable. */
            <Link href={href} className="after:absolute after:inset-0 after:z-10">
              <span className="block">{title[0]}</span>{" "}
              <span className="block">{title[1]}</span>
            </Link>
          ) : (
            <>
              <span className="block">{title[0]}</span>{" "}
              <span className="block">{title[1]}</span>
            </>
          )}
        </h3>
        <ul className="mt-[3.76cqw] text-[length:max(14px,4.6cqw)] font-bold leading-[1.2] tracking-[0.05em] text-muted">
          {t(services.en, services.es).map((service) => (
            <li key={service} className="mb-[2.3cqw] last:mb-0">
              {service}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Projects() {
  const t = useT();

  return (
    <section
      id="projects"
      className="relative bg-lavender px-6 pb-20 pt-16 md:pt-24 lg:px-0 lg:pb-24"
    >
      {/* 93px of 194px above the edge */}
      <BrushDivider offset="47.94%" flipped />
      <div className="relative">
        <div className="flex flex-col items-center gap-3">
          <Image src="/images/heart.png" alt="" width={120} height={82} />
          <h2 className="text-center font-condensed text-[36px] font-bold leading-[1.2] tracking-[0.05em] text-ink md:text-[44px]">
            {t("Latest Projects", "Últimos proyectos")}
          </h2>
        </div>
        <div className="mx-auto mt-8 grid max-w-[380px] gap-6 lg:w-[72vw] lg:min-w-[920px] lg:max-w-[1080px] lg:grid-cols-3 lg:gap-x-[3.24%]">
          {projects.map((project) => (
            <ProjectCard key={project.image} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
