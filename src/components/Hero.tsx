"use client";

import { useT } from "@/lib/i18n";
import { TypingHeadline } from "./TypingHeadline";

export function Hero() {
  const t = useT();

  return (
    <section className="px-6 pb-20 pt-10 lg:px-0 lg:pb-[min(7vw,112px)] lg:pt-[min(4.5vw,72px)] lg:landscape:flex lg:landscape:min-h-[calc(100svh-111px-min(2.725vw,47px))] lg:landscape:flex-col lg:landscape:justify-center">
      <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-8 lg:max-w-none lg:flex-row lg:justify-center lg:gap-[clamp(24px,2.5vw,40px)]">
        <div className="flex flex-col gap-3 text-center lg:gap-[min(0.93vw,16px)] lg:text-left">
          <TypingHeadline className="mx-auto max-w-[8em] font-condensed lg:mx-0 text-[length:calc(min(calc((100vw-48px)/8),72px)-4px)] font-extrabold leading-none tracking-[0.05em] text-body lg:text-[length:min(4.4vw,68px)]">
            <p className="text-[18px] leading-snug text-ink md:text-[20px] lg:text-[length:clamp(18px,1.55vw,22px)] lg:leading-[1.25]">
              {t(
                "Creating a space where your brand feels at home",
                "Creando un espacio donde tu marca se siente en casa",
              )}
            </p>
          </TypingHeadline>
        </div>
        <picture className="contents">
          {/* Still version for visitors who ask their system to reduce motion. */}
          <source
            className="hidden"
            media="(prefers-reduced-motion: reduce)"
            srcSet="/images/hero-illustration.svg"
          />
          <img
            src="/images/hero-illustration.gif"
            alt={t(
              "Animated illustration of Misha with long blue hair and big blue eyes",
              "Ilustración animada de Misha con pelo largo azul y grandes ojos azules",
            )}
            width={450}
            height={521}
            className="h-auto w-full max-w-[340px] md:max-w-[400px] lg:w-[clamp(250px,20vw,310px)] lg:max-w-none"
          />
        </picture>
      </div>
    </section>
  );
}
