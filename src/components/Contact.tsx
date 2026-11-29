"use client";

import { useT } from "@/lib/i18n";
import { BrushDivider } from "./BrushDivider";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const t = useT();

  return (
    <section id="contact" className="relative bg-white px-6 pb-16 pt-16 lg:py-24">
      {/* 88px of 194px above the edge */}
      <BrushDivider offset="45.36%" />
      <div className="relative mx-auto grid max-w-[600px] gap-8 lg:max-w-[1040px] lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="text-center lg:pt-8 lg:text-left">
          <h2 className="font-condensed text-[36px] font-bold leading-[1.2] tracking-[0.05em] text-ink md:text-[44px]">
            {t("Contact me", "Contáctame")}
          </h2>
          <span aria-hidden className="mx-auto mt-3 block h-1 w-14 rounded-full bg-accent lg:mx-0" />
          <p className="mt-5 text-balance text-[18px] font-medium leading-[1.5] text-ink md:text-[20px]">
            {t(
              "Available for freelance and independent contract work only.",
              "Disponible solo para trabajos freelance y contratos independientes.",
            )}
          </p>
          <p className="mt-3 text-balance text-[16px] leading-[27px] text-body md:text-[18px] md:leading-[30px]">
            {t(
              "I can work across Latin American and European time zones.",
              "Puedo trabajar en horarios de Latinoamérica y Europa.",
            )}
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
