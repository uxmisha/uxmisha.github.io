"use client";

import Image from "next/image";
import { useT } from "@/lib/i18n";
import { BrushDivider } from "./BrushDivider";
import { SocialLinks } from "./SocialLinks";

const skills = [
  { en: "UX/UI", es: "UX/UI" },
  { en: "Branding", es: "Branding" },
  { en: "Generate Images", es: "Generación de imágenes" },
  { en: "Photography", es: "Fotografía" },
  { en: "Illustration", es: "Ilustración" },
];

export function About() {
  const t = useT();

  return (
    <section id="about" className="relative bg-white px-6 pb-16 pt-[30px] lg:py-24">
      {/* 119px of 194px above the edge */}
      <BrushDivider offset="61.34%" />
      <div className="relative mx-auto flex max-w-[560px] flex-col items-center gap-5 text-center lg:max-w-none lg:flex-row lg:justify-center lg:gap-16 lg:text-left">
        <div className="relative size-[180px] shrink-0 lg:size-[280px]">
          <img
            src="/images/avatar-ring.svg"
            alt=""
            width={280}
            height={280}
            className="size-full"
          />
          {/* Inset keeps the ring width from the Figma frame (18px of 210px). */}
          <Image
            src="/images/avatar.png"
            alt={t("Photo of Misha wearing sunglasses", "Foto de Misha con gafas de sol")}
            width={232}
            height={232}
            className="absolute left-[8.57%] top-[8.57%] size-[82.86%]"
          />
        </div>

        <div className="text-body lg:max-w-[640px]">
          <h2 className="font-condensed font-bold leading-[1.2] tracking-[0.05em]">
            <span className="block text-[22px] text-primary md:text-[24px]">
              {t("Hello there!", "¡Hola!")}
            </span>
            <span className="block text-balance text-[length:calc(min(calc((100vw-48px)/9.4),52px)-4px)]">
              {t("I’m a Product Designer", "Soy Product Designer")}
            </span>
          </h2>

          <p className="mt-4 text-[16px] leading-[27px] md:text-[18px] md:leading-[30px]">
            {t(
              "Or an AI product designer? Or a digital designer? UX/UI? It’s hard to pick the right title in a world where technology hits the ground like a meteorite. But here we are. My real name is Sandra but you can just call me Misha, I have more than 5 years of experience creating products from just an idea and sometimes putting out fires in the office.",
              "¿O AI Product Designer? ¿O Digital Designer? ¿UX/UI? Es difícil elegir el título correcto en un mundo donde la tecnología cae como un meteorito. Pero aquí estamos. Mi nombre real es Sandra, pero puedes llamarme Misha. Tengo más de 5 años de experiencia creando productos a partir de una simple idea y, a veces, apagando incendios en la oficina.",
            )}
          </p>

          <h3 className="mt-7 text-[18px] font-semibold text-primary">
            {t("My Skills", "Mis habilidades")}
          </h3>
          <ul className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
            {skills.map((skill) => (
              <li
                key={skill.en}
                className="rounded-full border border-primary/40 bg-lavender px-4 py-1.5 text-[15px] font-medium tracking-[0.03em] text-ink"
              >
                {t(skill.en, skill.es)}
              </li>
            ))}
          </ul>

          <SocialLinks
            className="mt-6 justify-center gap-3 lg:justify-start"
            linkClass="border border-primary/40 bg-white hover:bg-lavender"
          />
        </div>
      </div>
    </section>
  );
}
