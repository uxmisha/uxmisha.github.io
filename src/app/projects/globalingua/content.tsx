"use client";

import Image from "next/image";
import { ProjectIntro } from "@/components/project/ProjectIntro";
import { Step } from "@/components/project/Step";
import { useT } from "@/lib/i18n";
import { copy, footerLink, gradient, heading } from "@/components/project/styles";

const defined = [
  {
    title: { en: "Audience", es: "Público" },
    text: {
      en: "People learning English for work, study, travel, or a move abroad.",
      es: "Personas que aprenden inglés por trabajo, estudios, viajes o para mudarse al extranjero.",
    },
  },
  {
    title: { en: "Teaching Approach", es: "Método de enseñanza" },
    text: {
      en: "Personal guidance and lessons shaped by each learner’s cultural background.",
      es: "Acompañamiento personal y clases adaptadas al contexto cultural de cada estudiante.",
    },
  },
  {
    title: { en: "Design Goal", es: "Objetivo de diseño" },
    text: {
      en: "A modern, trustworthy identity that students could recognize on the website, on social media, and on course certificates.",
      es: "Una identidad moderna y confiable que el alumnado pudiera reconocer en la web, en redes sociales y en los certificados.",
    },
  },
];

/* Left edge of the step numbers: 224px of the 1728px Figma frame. */
const stepRow = "mx-auto max-w-[960px] px-6 lg:max-w-none lg:px-0 lg:pl-[13%]";
const column = "mx-auto max-w-[960px] px-6";

export function GlobalinguaContent() {
  const t = useT();

  return (
    <main className="bg-[#f9f9f9]">
      <ProjectIntro
        title={["GLOBALINGUA", "ACADEMY"]}
        summary={t("An English academy for adults, children, and businesses across Latin America.", "Una academia de inglés para personas adultas, niños y empresas de toda Latinoamérica.")}
        need={t("Visitors needed to find the right English program for themselves, their children, or their team. Each audience needed a clear introduction to the teaching approach and a way to get started.", "Quienes visitaban la web necesitaban encontrar el programa de inglés adecuado para sí, para sus hijos o para su equipo. Cada público necesitaba una presentación clara del método de enseñanza y una forma de empezar.")}
        work={t("I designed Globalingua’s logo and the website’s UX/UI, then built the site with Next.js, TypeScript, and Tailwind CSS. I created a dedicated page for each audience, adapting the content and calls to action while keeping the visual identity consistent across all three.", "Diseñé el logo de Globalingua y la UX/UI de su web, y luego la desarrollé con Next.js, TypeScript y Tailwind CSS. Creé una página para cada público, adaptando el contenido y las llamadas a la acción sin perder la identidad visual en las tres.")}
      />

      {/* 01 · Logo concept */}
      <section className="py-14 lg:py-20">
        <div className={stepRow}>
          <Step number="01" title={t("Logo Concept", "Concepto de logo")} />
        </div>

        <div className={`${column} mt-8`}>
          <h3 className={heading}>
            {t(
              "The Design Brief",
              "El brief de diseño",
            )}
          </h3>
          <div className={`${copy} mt-4`}>
            <p>
              {t(
                "Before researching other language schools, I worked with my client to define who Globalingua wanted to reach and what made its approach to teaching English different. We discussed why students wanted to learn English, from preparing for a new job to moving abroad, and how lessons could reflect each student’s cultural background.",
                "Antes de investigar otras escuelas de idiomas, trabajé con mi cliente para definir a quién quería llegar Globalingua y qué hacía diferente su forma de enseñar inglés. Conversamos sobre por qué sus estudiantes querían aprender inglés, desde prepararse para un nuevo empleo hasta mudarse al extranjero, y cómo las clases podían reflejar el contexto cultural de cada persona.",
              )}
            </p>
            <p>
              {t(
                "Together, we used those conversations to write a brief for a visual identity that would feel personal and trustworthy, whether students saw the logo on social media or on a course certificate.",
                "A partir de esas conversaciones, escribimos juntos el brief de una identidad visual que se sintiera cercana y confiable, ya fuera que el alumnado viera el logo en redes sociales o en un certificado.",
              )}
            </p>
          </div>

          <h3 className={`${heading} mt-12`}>
            {t(
              "What We Defined",
              "Lo que definimos",
            )}
          </h3>
          <ul className="mt-6 grid gap-5 md:grid-cols-3 lg:gap-10">
            {defined.map((item) => (
              <li
                key={item.title.en}
                className="rounded-[12px] border-[1.5px] border-primary/30 shadow-[0_10px_30px_-12px] shadow-primary/25 bg-linear-to-b from-[#d8dfff] to-[#fef7df] px-6 py-10 text-center md:px-4 lg:min-h-[300px] lg:px-6"
              >
                <h4 className="mx-auto max-w-[5.5em] font-condensed text-[32px] font-bold leading-[1.15] tracking-[0.05em] text-black lg:text-[36px]">
                  {t(item.title.en, item.title.es)}
                </h4>
                <p className="mx-auto mt-4 max-w-[250px] text-[16px] font-medium leading-[1.3] tracking-[0.05em] text-muted lg:text-[18px]">
                  {t(item.text.en, item.text.es)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Research */}
      <section className="bg-[#e4e7f2] py-14 lg:py-20">
        <div className={column}>
          <h3 className={heading}>{t("Research", "Investigación")}</h3>
          <div className={`${copy} mt-4`}>
            <p>
              {t(
                "Building on the client brief, I compared how Open English, Poliglota, ABA English, and Duolingo use imagery and tone of voice to speak to learners. I looked at details like Poliglota’s use of everyday photography and the humor behind Duolingo’s mascot.",
                "Partiendo del brief, comparé cómo Open English, Poliglota, ABA English y Duolingo usan las imágenes y el tono de voz para hablarle a sus estudiantes. Observé detalles como la fotografía cotidiana de Poliglota y el humor detrás de la mascota de Duolingo.",
              )}
            </p>
            <p>
              {t(
                "I put together a presentation and walked my client through the findings. I then presented three logo concepts for Globalingua, each exploring a different aspect of learning a language: community, conversation, and learning step by step.",
                "Preparé una presentación y revisé los hallazgos con mi cliente. Después presenté tres conceptos de logo para Globalingua, cada uno centrado en un aspecto distinto de aprender un idioma: la comunidad, la conversación y el aprendizaje paso a paso.",
              )}
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[1238px] px-6">
          <Image
            src="/images/globalingua/research.webp"
            alt={t("Research presentation titled “Construyendo la identidad de Globalingua”", "Presentación de investigación titulada “Construyendo la identidad de Globalingua”")}
            width={2456}
            height={940}
            sizes="(max-width: 1238px) 100vw, 1190px"
            className="h-auto w-full rounded-[10px] lg:rounded-[20px]"
          />
        </div>
      </section>

      {/* Selected concept */}
      <section className="lg:grid lg:grid-cols-[794fr_934fr]">
        <div className="relative aspect-[934/678] lg:order-2">
          <Image
            src="/images/globalingua/shirt.webp"
            alt={t("Purple T-shirt with the Globalingua speech bubble logo", "Camiseta morada con el logo de Globalingua en forma de bocadillo")}
            fill
            sizes="(max-width: 1023px) 100vw, 54vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-14 lg:py-8 lg:pl-[21%]">
          <div className="mx-auto w-full max-w-[640px] lg:mx-0 lg:max-w-[370px]">
            <h3 className={`${heading} !leading-[1.1]`}>
              {t(
                "Conversation · Selected by the client",
                "Conversación · Elegido por el cliente",
              )}
            </h3>
            <p className={`${copy} mt-4`}>
              {t(
                "I drew a speech bubble with two dots inside to represent two people talking face to face. I paired its soft curves with bold lowercase lettering in Bakbak One. The client chose this concept as Globalingua’s logo.",
                "Dibujé un bocadillo de diálogo con dos puntos en su interior para representar a dos personas hablando cara a cara. Combiné sus curvas suaves con letras minúsculas gruesas en Bakbak One. El cliente eligió este concepto como logo de Globalingua.",
              )}
            </p>
          </div>
        </div>
      </section>

      {/* 02 · Brand guidelines */}
      <section className="lg:grid lg:grid-cols-[794fr_934fr]">
        <Image
          src="/images/globalingua/brandbook.webp"
          alt={t("Globalingua brandbook: the cover and several of its pages", "Manual de marca de Globalingua: la portada y varias de sus páginas")}
          width={971}
          height={1619}
          sizes="(max-width: 1023px) 100vw, 46vw"
          className="mx-auto h-auto w-full max-w-[640px] lg:max-w-none"
        />
        <div className="flex flex-col justify-center px-6 py-14 lg:py-0 lg:pl-[18.6%]">
          <div className="mx-auto w-full max-w-[640px] lg:mx-0 lg:max-w-[460px]">
            <Step number="02" title={t("Brand Guidelines", "Manual de marca")} />
            <div className={`${copy} mt-6 lg:pl-[clamp(80px,7vw,104px)]`}>
              <p>
                {t(
                  "I wrote and designed Globalingua’s brand guidelines, a guide of more than 50 pages covering how the academy looks and sounds. I documented the logo variations, color palette, and typography, and defined how the academy speaks to learners.",
                  "Redacté y diseñé el manual de marca de Globalingua, una guía de más de 50 páginas sobre cómo se ve y cómo suena la academia. Documenté las variaciones del logo, la paleta de colores y la tipografía, y definí cómo la academia se dirige a sus estudiantes.",
                )}
              </p>
              <p>
                {t(
                  "I also showed how these choices come together in practice, from the way Globalingua writes a social media post to how its logo appears on merchandise.",
                  "También mostré cómo estas decisiones se aplican en la práctica, desde la forma en que Globalingua escribe una publicación en redes sociales hasta cómo aparece su logo en el merchandising.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Web */}
      <section className="pt-14 lg:pt-20">
        <div className={stepRow}>
          <Step number="03" title={t("Globalingua\nWeb", "Web de\nGlobalingua")} />
        </div>

        <div className="mx-auto mt-8 max-w-[1128px] px-6">
          <h3 className={heading}>
            {t(
              "Information Architecture",
              "Arquitectura de información",
            )}
          </h3>
          <div className={`${copy} mt-4`}>
            <p>
              {t(
                "Before designing the screens, I met with my client to map out Globalingua’s website. Together, we organized the site around three audiences: adults learning English, parents looking for classes for their children, and companies seeking training for their teams.",
                "Antes de diseñar las pantallas, me reuní con mi cliente para trazar el mapa de la web de Globalingua. Organizamos el sitio en torno a tres públicos: personas adultas que aprenden inglés, padres y madres que buscan clases para sus hijos y empresas que quieren capacitar a sus equipos.",
              )}
            </p>
            <p>
              {t(
                "For the adult program, we placed the invitation to book a free class at the top of the page. We then outlined how to explain the teaching approach, introduce one-to-one and group classes, and present the learning modules. Further down, we included answers to questions about pricing, course length, and certification.",
                "Para el programa de adultos, colocamos la invitación a reservar una clase gratuita en la parte superior de la página. Luego definimos cómo explicar el método de enseñanza, presentar las clases individuales y grupales y mostrar los módulos de aprendizaje. Más abajo incluimos respuestas a preguntas sobre precios, duración de los cursos y certificación.",
              )}
            </p>
          </div>
          <div className="mt-8 grid items-start gap-5 md:grid-cols-[338fr_931fr]">
            <Image
              src="/images/globalingua/ia-notes.png"
              alt={t("Information architecture notes for the Globalingua website, in Spanish", "Notas de arquitectura de información de la web de Globalingua")}
              width={676}
              height={798}
              sizes="(max-width: 767px) 100vw, 290px"
              className="mx-auto h-auto w-full max-w-[400px] md:max-w-none"
            />
            <Image
              src="/images/globalingua/ia-screens.webp"
              alt={t("Screens of the Globalingua website for adults, children, and companies", "Pantallas de la web de Globalingua para personas adultas, niños y empresas")}
              width={1564}
              height={1182}
              sizes="(max-width: 767px) 100vw, 790px"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className={`${column} py-14 lg:py-20`}>
          <h3 className={heading}>
            {t(
              "Front-End Development",
              "Desarrollo front-end",
            )}
          </h3>
          <p className={`${copy} mt-4`}>
            {t(
              "I built Globalingua’s website with React, Next.js, and Tailwind CSS. Each homepage uses the same navigation and visual identity, with imagery and calls to action tailored to its audience.",
              "Desarrollé la web de Globalingua con React, Next.js y Tailwind CSS. Cada página de inicio comparte la navegación y la identidad visual, con imágenes y llamadas a la acción pensadas para su público.",
            )}
          </p>
        </div>

        {/* A plain img keeps the GIF animated. */}
        <img
          src="/images/globalingua/laptop.gif"
          alt={t("Animation of the Globalingua website on a tablet", "Animación de la web de Globalingua en una tablet")}
          width={960}
          height={540}
          loading="lazy"
          className="mx-auto block h-auto w-[calc(100%-48px)] max-w-[820px] rounded-[12px] lg:rounded-[20px]"
        />
      </section>

      {/* 04 · Instagram */}
      <section className="px-6 py-14 text-center lg:py-20">
        <div className="flex justify-center text-left">
          <Step number="04" title={t("Instagram Post Design", "Diseño de posts de Instagram")} />
        </div>
        <p className={`${copy} mx-auto mt-6 max-w-[420px]`}>
          {t(
            "I designed Instagram posts for Globalingua, adapting the brand’s colors and typography to layouts that are easy to read on a phone.",
            "Diseñé publicaciones de Instagram para Globalingua, adaptando los colores y la tipografía de la marca a composiciones fáciles de leer en el teléfono.",
          )}
        </p>
      </section>

      <Image
        src="/images/globalingua/instagram.webp"
        alt={t("Three Globalingua Instagram posts", "Tres publicaciones de Instagram de Globalingua")}
        width={1672}
        height={941}
        sizes="100vw"
        className="h-auto w-full"
      />

      <footer
        className={`${gradient} flex flex-col items-center justify-center gap-6 px-6 py-12 text-center md:flex-row md:justify-end md:gap-12 md:px-[5.5%] md:text-left lg:min-h-[220px]`}
      >
        <div role="img" aria-label="Globalingua" className="flex items-center gap-3">
          <img
            src="/images/globalingua/logo-mark.svg"
            alt=""
            width={76}
            height={52}
            className="h-auto w-[56px]"
          />
          <img
            src="/images/globalingua/logo-type.svg"
            alt=""
            width={218}
            height={36}
            className="h-auto w-[160px]"
          />
        </div>
        <p className={`${copy} max-w-[360px]`}>
          {t(
            <>
              You can visit{" "}
              <a
                href="https://globalingua.la"
                target="_blank"
                rel="noreferrer"
                className={footerLink}
              >
                globalingua.la
              </a>{" "}
              or follow{" "}
              <a
                href="https://www.instagram.com/globalingua.la/"
                target="_blank"
                rel="noreferrer"
                className={footerLink}
              >
                @globalingua.la
              </a>{" "}
              on Instagram for the latest updates.
            </>,
            <>
              Puedes visitar{" "}
              <a href="https://globalingua.la" target="_blank" rel="noreferrer" className={footerLink}>
                globalingua.la
              </a>{" "}
              o seguir a{" "}
              <a href="https://www.instagram.com/globalingua.la/" target="_blank" rel="noreferrer" className={footerLink}>
                @globalingua.la
              </a>{" "}
              en Instagram para ver las últimas novedades.
            </>,
          )}
        </p>
      </footer>
    </main>
  );
}
