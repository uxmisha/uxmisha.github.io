"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useT } from "@/lib/i18n";
import { LanguageSwitch } from "../LanguageSwitch";
import { copy, gradient } from "./styles";

const label = "text-[16px] font-normal leading-[30px] text-[#787878] md:text-[18px]";

type Props = {
  title: [string, string];
  summary: ReactNode;
  need: ReactNode;
  work: ReactNode;
};

/**
 * Title band plus "The need" and "My work", the opening of every project page.
 * Horizontal measurements are percentages of the 1728px Figma frame.
 */
export function ProjectIntro({ title, summary, need, work }: Props) {
  const t = useT();

  return (
    <>
      <header className={`${gradient} relative px-6 pb-12 pt-6 lg:px-0 lg:py-[min(5.5vw,80px)]`}>
        <LanguageSwitch className="absolute right-5 top-[30px] lg:right-[3.5vw] lg:top-5" />
        <div className="relative mx-auto max-w-[640px] lg:max-w-none lg:pl-[13%]">
          <Link
            href="/#projects"
            aria-label={t("Back to projects", "Volver a proyectos")}
            className="mb-4 -ml-2 block w-fit transition-opacity hover:opacity-60 lg:absolute lg:left-[4.7%] lg:top-0 lg:m-0"
          >
            <img
              src="/images/project/back.svg"
              alt=""
              width={107}
              height={107}
              className="size-14 lg:size-[min(5.2vw,76px)]"
            />
          </Link>
          <h1 className="font-condensed text-[length:min(52px,12vw)] font-bold leading-[1.15] tracking-[0.05em] text-body lg:text-[length:clamp(52px,4.7vw,72px)]">
            <span className="block">{title[0]}</span>{" "}
            <span className="block">{title[1]}</span>
          </h1>
          <p className="mt-3 max-w-[420px] text-[18px] leading-[1.35] text-body lg:text-[22px]">
            {summary}
          </p>
        </div>
      </header>

      <div className="bg-[#f4f4f4] px-6 py-10 lg:px-0 lg:py-14">
        <div className="mx-auto grid max-w-[640px] gap-8 lg:max-w-none lg:grid-cols-[42.6%_1fr] lg:gap-0 lg:pl-[13%]">
          <section>
            <h2 className={label}>{t("THE NEED", "LA NECESIDAD")}</h2>
            <p className={`${copy} mt-2 max-w-[430px]`}>{need}</p>
          </section>
          <section>
            <h2 className={label}>{t("MY WORK", "MI TRABAJO")}</h2>
            <p className={`${copy} mt-2 max-w-[430px] lg:pr-6`}>{work}</p>
          </section>
        </div>
      </div>
    </>
  );
}
