"use client";

import Image from "next/image";
import { AutoplayVideo } from "@/components/project/AutoplayVideo";
import { ProjectIntro } from "@/components/project/ProjectIntro";
import { Step } from "@/components/project/Step";
import { useT } from "@/lib/i18n";
import { copy, heading } from "@/components/project/styles";

/* Text column and step numbers share this width; the text is indented under the title. */
const column = "mx-auto max-w-[920px] px-6";
const text = `${copy} mt-6 lg:pl-8`;
const step = { numberClass: "text-[#fccf55]", titleClass: "max-w-[12em]" };

export function MetroAlmacenContent() {
  const t = useT();

  return (
    <main className="bg-[#f9f9f9]">
      <ProjectIntro
        title={["METRO ALMACÉN", t("B2B APP", "APP B2B")]}
        summary={t("A mobile app for business customers to place orders with Metro Almacén Perú.", "Una app móvil para que clientes empresariales hagan pedidos a Metro Almacén Perú.")}
        need={t("The project was already four to five months behind schedule. Several functional requirements were inconsistent, and the team needed to clarify how ordering should work for customers in Peru before development could move forward.", "El proyecto ya acumulaba entre cuatro y cinco meses de retraso. Varios requisitos funcionales eran inconsistentes, y el equipo necesitaba aclarar cómo debían funcionar los pedidos para la clientela en Perú antes de avanzar con el desarrollo.")}
        work={t("As a UX Specialist on the Technology team, I designed the app for Metro Almacén Perú’s Commercial team. I worked with analysts to resolve gaps in the requirements and designed mobile flows in Figma using Prisma, Cencosud Chile’s design system.", "Como especialista UX del equipo de Tecnología, diseñé la app para el equipo Comercial de Metro Almacén Perú. Trabajé con analistas para resolver vacíos en los requisitos y diseñé los flujos móviles en Figma con Prisma, el sistema de diseño de Cencosud Chile.")}
      />

      {/* 01 · Requirements */}
      <section className="pt-14 lg:pt-20">
        <div className={column}>
          <Step number="01" title={t("From requirements to user flows", "De los requisitos a los flujos de usuario")} {...step} />
          <p className={text}>
            {t(
              "I reviewed the analysts’ functional documents before designing each flow. When two requirements conflicted or a step was unclear, I checked with the Commercial team to understand how the process worked in Peru. I then helped the analysts revise the documentation or mapped out a new flow in Figma so we could agree on what development needed to build.",
              "Revisaba los documentos funcionales de los analistas antes de diseñar cada flujo. Cuando dos requisitos se contradecían o un paso no estaba claro, consultaba con el equipo Comercial para entender cómo funcionaba el proceso en Perú. Luego ayudaba a los analistas a corregir la documentación o trazaba un nuevo flujo en Figma para acordar qué debía construir el equipo de desarrollo.",
            )}
          </p>
        </div>
        <figure className="mx-auto mt-10 max-w-[868px] px-6">
          <div className="grid grid-cols-[614fr_371fr] bg-white">
            <Image
              src="/images/metro/doc.webp"
              alt={t("Cover of the functional document for the B2B project in Peru, in Spanish", "Portada del documento funcional del proyecto B2B en Perú")}
              width={1228}
              height={1358}
              sizes="(max-width: 868px) 62vw, 510px"
              className="h-auto w-full"
            />
            <div className="relative">
              <Image
                src="/images/metro/wireframe.webp"
                alt={t("Wireframe of a product list on a phone", "Wireframe de una lista de productos en un teléfono")}
                fill
                sizes="(max-width: 868px) 38vw, 310px"
                className="object-cover"
              />
            </div>
            <Image
              src="/images/metro/table.webp"
              alt={t("Table listing the seven features in the project scope, in Spanish", "Tabla con las siete funcionalidades incluidas en el alcance del proyecto")}
              width={1590}
              height={856}
              sizes="(max-width: 868px) 100vw, 820px"
              className="col-span-2 h-auto w-full"
            />
          </div>
        </figure>
      </section>

      {/* 02 · Reviews */}
      <section className="pt-14 lg:pt-20">
        <div className={column}>
          <Step number="02" title={t("Reviewing each flow with Prisma and Commercial", "Revisión de cada flujo con Prisma y Comercial")} {...step} />
          <div className={text}>
            <p>
              {t(
                "Each flow went through two reviews. First, I walked the Prisma team through the design to check it against Cencosud Chile’s UX guidelines. Then I presented it to the Commercial team, who assessed whether it worked for their customers in Peru. I revised the flow until it was approved before moving on to the next one.",
                "Cada flujo pasaba por dos revisiones. Primero, recorría el diseño con el equipo de Prisma para comprobar que cumpliera las guías UX de Cencosud Chile. Después lo presentaba al equipo Comercial, que evaluaba si funcionaba para su clientela en Perú. Ajustaba el flujo hasta que se aprobaba antes de pasar al siguiente.",
              )}
            </p>
            <p>
              {t(
                "Some patterns that worked in Chile didn’t fit the local ordering process. The customer base in Peru was over 45, and the Commercial team’s feedback helped me identify where the proposed sequence of steps needed to change. In those cases, I designed a Peru-specific flow.",
                "Algunos patrones que funcionaban en Chile no encajaban con el proceso de pedidos local. La clientela en Perú tenía más de 45 años, y los comentarios del equipo Comercial me ayudaron a identificar dónde debía cambiar la secuencia de pasos propuesta. En esos casos, diseñé un flujo específico para Perú.",
              )}
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[975px] px-6">
          {/* Shows the lower part of the slide, framed as in Figma. */}
          <div className="relative aspect-[1112/466] overflow-hidden">
            <Image
              src="/images/metro/review.png"
              alt={t("Review process: design the flow, review UX guidelines, validate the process with Commercial, and begin the next flow once approved", "Proceso de revisión: diseñar el flujo, revisar las guías UX, validar el proceso con Comercial y pasar al siguiente flujo una vez aprobado")}
              width={1920}
              height={1080}
              sizes="(max-width: 975px) 100vw, 927px"
              className="absolute left-0 top-[-34.17%] h-[134.23%] w-full max-w-none"
            />
          </div>
        </div>
      </section>

      {/* 03 · Figma */}
      <section className="pt-14 lg:pt-20">
        <div className={column}>
          <Step number="03" title={t("Designing and documenting the app in Figma", "Diseño y documentación de la app en Figma")} {...step} />
          <div className={`${text} space-y-[27px] md:space-y-[30px]`}>
            <p>
              {t(
                <>
                  I designed the mobile flows for Metro Almacén Perú’s B2B app in Figma. My work
                  covered sign-in and registration, the home screen, product browsing by
                  category, product listing and detail pages, the shopping cart, shipping, and
                  checkout. I also designed separate <em>My Account</em> flows for customers and
                  sales representatives.
                </>,
                <>
                  Diseñé en Figma los flujos móviles de la app B2B de Metro Almacén Perú. Mi trabajo abarcó el inicio de sesión y registro, la pantalla principal, la exploración de productos por categoría, el listado y el detalle de producto, el carrito de compras, el envío y el pago. También diseñé flujos de <em>Mi Cuenta</em> distintos para clientes y representantes de ventas.
                </>,
              )}
            </p>
            <p>
              {t(
                "I used Prisma components throughout the app and created custom components where the local process called for them. When a pattern from Chile didn’t fit how customers placed orders in Peru, I adapted the sequence of screens.",
                "Usé componentes de Prisma en toda la app y creé componentes propios cuando el proceso local lo requería. Cuando un patrón de Chile no se ajustaba a la forma de hacer pedidos en Perú, adaptaba la secuencia de pantallas.",
              )}
            </p>
            <p>
              {t(
                <>
                  I annotated the flows directly in Figma so developers and teammates could see
                  how each screen should behave. In <em>My Account</em>, for example, I labeled
                  each version by customer type to show who could contact a sales representative
                  or view quotes. I also documented what users would see while account data
                  loaded or a button action was processing.
                </>,
                <>
                  Anoté los flujos directamente en Figma para que el equipo, incluido desarrollo, viera cómo debía comportarse cada pantalla. En <em>Mi Cuenta</em>, por ejemplo, etiqueté cada versión según el tipo de cliente para indicar quién podía contactar a un representante de ventas o ver cotizaciones. También documenté lo que se vería mientras cargaban los datos de la cuenta o se procesaba la acción de un botón.
                </>,
              )}
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 grid max-w-[1168px] items-start gap-4 px-6 md:grid-cols-[325fr_1019fr] md:gap-0">
          <Image
            src="/images/metro/account.webp"
            alt={t("My Account screen of the app", "Pantalla Mi Cuenta de la app")}
            width={712}
            height={1434}
            sizes="(max-width: 767px) 260px, 280px"
            className="mx-auto h-auto w-full max-w-[260px] md:max-w-none"
          />
          <Image
            src="/images/metro/flows.webp"
            alt={t("Annotated My Account flows in Figma", "Flujos de Mi Cuenta anotados en Figma")}
            width={2048}
            height={1316}
            sizes="(max-width: 767px) 100vw, 850px"
            className="h-auto w-full"
          />
        </div>
      </section>

      {/* Design challenge */}
      <section className="pt-14 lg:pt-20">
        <div className={column}>
          <p className="text-[16px] text-black md:text-[18px]">{t("DESIGN CHALLENGE", "RETO DE DISEÑO")}</p>
          <h2 className={`${heading} mt-2`}>
            {t("Designing a product card for volume pricing", "Una tarjeta de producto para precios por volumen")}
          </h2>
          <div className={`${copy} mt-4 space-y-[27px] md:space-y-[30px]`}>
            <p>
              {t(
                "Metro Almacén Perú’s customers could buy the same product at different unit prices depending on how much they ordered. Prisma had no product card for this scenario. Customers needed to see two things together while browsing the catalog: the price per unit and the minimum quantity required to get it.",
                "La clientela de Metro Almacén Perú podía comprar un mismo producto a distintos precios por unidad según la cantidad pedida. Prisma no tenía una tarjeta de producto para este caso. Al explorar el catálogo, había que ver dos datos juntos: el precio por unidad y la cantidad mínima necesaria para obtenerlo.",
              )}
            </p>
            <p>
              {t(
                "The Commercial team challenged how those prices appeared on the card. In my discussions with the Prisma team, I had to explain why a single displayed price would be ambiguous for buyers in Peru. I kept the familiar card layout and designed a volume-pricing variant in Figma. Each row paired a minimum quantity with its unit price, and I highlighted the lowest unit price alongside the quantity needed to qualify.",
                "El equipo Comercial cuestionó cómo aparecían esos precios en la tarjeta. En mis conversaciones con el equipo de Prisma, tuve que explicar por qué mostrar un único precio resultaría ambiguo para quienes compran en Perú. Mantuve la estructura conocida de la tarjeta y diseñé en Figma una variante de precios por volumen. Cada fila combinaba una cantidad mínima con su precio por unidad, y destaqué el precio más bajo junto a la cantidad necesaria para acceder a él.",
              )}
            </p>
          </div>
        </div>
        <figure className="mx-auto mt-10 max-w-[945px] px-6">
          <Image
            src="/images/metro/cards.png"
            alt={t("Two annotated product card variants in Figma", "Dos variantes anotadas de la tarjeta de producto en Figma")}
            width={2392}
            height={1488}
            sizes="(max-width: 945px) 100vw, 897px"
            className="h-auto w-full"
          />
          <figcaption className="mt-4 text-[15px] italic leading-[1.65] text-black md:text-[16px]">
            {t(
              "Two product card variants for the Peru app. The volume-pricing card shows how the unit price drops from S/6.80 for one unit to S/6.50 per unit when ordering 24 or more. The Figma annotations explain how to display Cencosud card discounts in each variant.",
              "Dos variantes de la tarjeta de producto para la app de Perú. La tarjeta de precios por volumen muestra cómo el precio baja de S/6.80 por una unidad a S/6.50 por unidad al pedir 24 o más. Las anotaciones de Figma explican cómo mostrar los descuentos con tarjeta Cencosud en cada variante.",
            )}
          </figcaption>
        </figure>
      </section>

      {/* 04 · Development */}
      <section className="pt-14 lg:pt-20">
        <div className={column}>
          <Step number="04" title={t("Refining flows during development", "Ajuste de los flujos durante el desarrollo")} {...step} />
          <p className={text}>
            {t(
              "As the team built the app, I worked with analysts and developers to clarify how specific steps should work. I updated the affected flows in Figma so the team could refer to the agreed design during implementation.",
              "Mientras el equipo construía la app, trabajé con analistas y developers para aclarar cómo debían funcionar pasos específicos. Actualizaba en Figma los flujos afectados para que el equipo pudiera consultar el diseño acordado durante la implementación.",
            )}
          </p>
        </div>
        <AutoplayVideo
          src="/videos/metro-ingreso.mp4"
          poster="/images/metro/video-poster.webp"
          label={t("Walkthrough of the sign-in flow in the Metro Almacén app", "Recorrido por el flujo de inicio de sesión de la app de Metro Almacén")}
          className="mx-auto mt-10 block aspect-video w-[calc(100%-48px)] max-w-[820px] rounded-[12px] bg-[#f2f2f2] object-cover lg:rounded-[20px]"
        />
        <p className={`${copy} mx-auto max-w-[600px] px-6 py-12 text-center lg:py-16`}>
          {t(
            <>
              Available on the App Store and Google Play starting in{" "}
              <span className="font-semibold">January 2027</span>.
            </>,
            <>
              Disponible en App Store y Google Play a partir de{" "}
              <span className="font-semibold">enero de 2027</span>.
            </>,
          )}
        </p>
      </section>
    </main>
  );
}
