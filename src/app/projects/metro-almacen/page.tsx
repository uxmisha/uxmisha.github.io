import type { Metadata } from "next";
import { MetroAlmacenContent } from "./content";

export const metadata: Metadata = {
  title: "Metro Almacén App B2B — Misha",
  description:
    "Una app móvil para que clientes empresariales hagan pedidos a Metro Almacén Perú.",
};

export default function MetroAlmacen() {
  return <MetroAlmacenContent />;
}
