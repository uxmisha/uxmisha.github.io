"use client";

import Image from "next/image";
import { ProjectIntro } from "@/components/project/ProjectIntro";
import { useT } from "@/lib/i18n";
import { copy, footerLink, gradient, heading } from "@/components/project/styles";

const videos = [
  {
    image: "/images/sidsel/video-umbrella.webp",
    href: "https://www.instagram.com/p/DderR4_p5vM/",
    label: {
      en: "Watch the Portofino Collection video with the blue umbrella on Instagram",
      es: "Ver en Instagram el video de la colección Portofino con la sombrilla azul",
    },
  },
  {
    image: "/images/sidsel/video-shirt.webp",
    href: "https://www.instagram.com/p/DctmhB0x-_T/",
    label: {
      en: "Watch the video with the red striped shirt on Instagram",
      es: "Ver en Instagram el video con la camisa de rayas rojas",
    },
  },
];

export function SidselThomsenContent() {
  const t = useT();

  return (
    <main className="bg-[#f9f9f9]">
      <ProjectIntro
        title={["SIDSEL", "THOMSEN"]}
        summary={t("Sidsel Thomsen is a Peruvian sleepwear brand working with Pima cotton.", "Sidsel Thomsen es una marca peruana de ropa de dormir que trabaja con algodón Pima.")}
        need={t("The brand needed an online store where customers could explore its collections and choose between different colors and set combinations. It also needed a product catalog and campaign imagery to present the collections consistently across its sales channels.", "La marca necesitaba una tienda online donde su clientela pudiera explorar las colecciones y elegir entre distintos colores y combinaciones de conjuntos. También necesitaba un catálogo de productos e imágenes de campaña para presentar las colecciones de forma coherente en todos sus canales de venta.")}
        work={t("My work brings together WooCommerce development, product merchandising, product catalog design, and AI-generated campaign imagery.", "Mi trabajo reúne desarrollo en WooCommerce, merchandising de productos, diseño de catálogos e imágenes de campaña generadas con IA.")}
      />

      <section className="lg:grid lg:grid-cols-[833fr_895fr]">
        <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[833/1083]">
          <Image
            src="/images/sidsel/web.webp"
            alt={t("Phone showing the Sidsel Thomsen online store on a green knit blanket", "Teléfono con la tienda online de Sidsel Thomsen sobre una manta verde tejida")}
            fill
            sizes="(max-width: 1023px) 100vw, 49vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-14 lg:py-0 lg:pl-[24%] lg:pr-6">
          <div className="mx-auto w-full max-w-[640px] lg:mx-0 lg:max-w-[370px]">
            <img
              src="/images/sidsel/woo.png"
              alt=""
              width={300}
              height={300}
              className="-mb-2 size-[140px] opacity-[0.06] lg:size-[min(15vw,220px)]"
            />
            <h2 className={heading}>
              {t(
                "Web Development",
                "Desarrollo web",
              )}
            </h2>
            <div className={`${copy} mt-4`}>
              <p>
                {t(
                  "I developed Sidsel Thomsen’s online store using WordPress and WooCommerce, adapting the theme’s layouts and components to the brand’s visual style and product range.",
                  "Desarrollé la tienda online de Sidsel Thomsen con WordPress y WooCommerce, adaptando los diseños y componentes del tema al estilo visual y la línea de productos de la marca.",
                )}
              </p>
              <p>
                {t(
                  "My work included the homepage, collection pages, product pages, and navigation, bringing together campaign imagery and product information across desktop and mobile.",
                  "Mi trabajo incluyó la página de inicio, las páginas de colecciones, las páginas de producto y la navegación, integrando las imágenes de campaña y la información de los productos en escritorio y móvil.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="lg:grid lg:grid-cols-[834fr_894fr]">
        <div className="relative aspect-[4/5] md:aspect-square lg:order-2 lg:aspect-[894/1272]">
          <Image
            src="/images/sidsel/catalog.webp"
            alt={t("Open catalog of the Portofino Collection on a wooden table next to a coffee", "Catálogo abierto de la colección Portofino sobre una mesa de madera junto a un café")}
            fill
            sizes="(max-width: 1023px) 100vw, 52vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-14 lg:py-0 lg:pl-[22.5%] lg:pr-6">
          <div className="mx-auto w-full max-w-[640px] lg:mx-0 lg:max-w-[370px]">
            <h2 className={heading}>
              {t(
                "Product Catalog Design",
                "Diseño de catálogos",
              )}
            </h2>
            <p className={`${copy} mt-4`}>
              {t(
                "I designed Spanish-language catalogs for Sidsel Thomsen’s sleepwear collections. Each layout pairs images of the pajama sets with product details and pricing. I created two versions of each catalog, one with prices in Peruvian soles and the other in euros.",
                "Diseñé catálogos en español para las colecciones de ropa de dormir de Sidsel Thomsen. Cada composición combina imágenes de los conjuntos de pijama con detalles y precios de los productos. Creé dos versiones de cada catálogo: una con precios en soles peruanos y otra en euros.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 text-center lg:py-24">
        <div className="mx-auto max-w-[600px] px-6">
          <h2 className={heading}>
            {t(
              "AI Campaign Videos & Imagery",
              "Videos e imágenes de campaña con IA",
            )}
          </h2>
          <p className={`${copy} mt-4`}>
            {t(
              <>
                I created two AI-generated video ads for Sidsel Thomsen’s launch, along with a
                series of images for its sleepwear collections. To produce the videos, I used{" "}
                <span className="font-medium">Kling 3.0</span> and{" "}
                <span className="font-medium">Seedance 2.5</span> on OpenArt.ai.
              </>,
              <>
                Creé dos anuncios en video generados con IA para el lanzamiento de Sidsel Thomsen, además de una serie de imágenes para sus colecciones de ropa de dormir. Para producir los videos usé <span className="font-medium">Kling 3.0</span> y{" "}
                <span className="font-medium">Seedance 2.5</span> en OpenArt.ai.
              </>,
            )}
          </p>
        </div>

        <div className="relative mt-8">
          <img
            src="/images/sidsel/wordmark.png"
            alt=""
            width={2352}
            height={210}
            className="absolute left-1/2 top-0 h-auto w-[88%] max-w-[1050px] -translate-x-1/2 opacity-[0.19] lg:w-[72.6%]"
          />
          <ul className="relative mx-auto grid max-w-[640px] grid-cols-2 gap-3 px-6 pt-[4vw] md:gap-9 lg:pt-[min(3.2vw,48px)]">
            {videos.map((video) => (
              <li key={video.href}>
                <a
                  href={video.href}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block aspect-[398/862] overflow-hidden rounded-[12px] transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none md:rounded-[20px]"
                >
                  <Image
                    src={video.image}
                    alt={t(video.label.en, video.label.es)}
                    fill
                    sizes="(max-width: 640px) 45vw, 300px"
                    className="object-cover"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Image
        src="/images/sidsel/collection.webp"
        alt={t("Four models wearing pajama sets from the Sidsel Thomsen collections", "Cuatro modelos con conjuntos de pijama de las colecciones de Sidsel Thomsen")}
        width={1672}
        height={941}
        sizes="100vw"
        className="h-auto w-full"
      />

      <footer
        className={`${gradient} flex flex-col items-center justify-center gap-5 px-6 py-12 text-center md:flex-row md:justify-end md:px-[5.5%] md:text-left lg:min-h-[220px]`}
      >
        <img
          src="/images/sidsel/isologo.png"
          alt=""
          width={1662}
          height={1445}
          className="h-auto w-[70px]"
        />
        <p className={`${copy} max-w-[360px]`}>
          {t(
            <>
              You can visit{" "}
              <a
                href="https://www.sidselthomsen.com"
                target="_blank"
                rel="noreferrer"
                className={footerLink}
              >
                sidselthomsen.com
              </a>{" "}
              or follow{" "}
              <a
                href="https://www.instagram.com/sidsel.thomsen/"
                target="_blank"
                rel="noreferrer"
                className={footerLink}
              >
                @sidsel.thomsen
              </a>{" "}
              on Instagram for the latest updates.
            </>,
            <>
              Puedes visitar{" "}
              <a href="https://www.sidselthomsen.com" target="_blank" rel="noreferrer" className={footerLink}>
                sidselthomsen.com
              </a>{" "}
              o seguir a{" "}
              <a href="https://www.instagram.com/sidsel.thomsen/" target="_blank" rel="noreferrer" className={footerLink}>
                @sidsel.thomsen
              </a>{" "}
              en Instagram para ver las últimas novedades.
            </>,
          )}
        </p>
      </footer>
    </main>
  );
}
