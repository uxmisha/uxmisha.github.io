import type { Metadata } from "next";
import { GlobalinguaContent } from "./content";

export const metadata: Metadata = {
  title: "Globalingua Academy — Misha",
  description: "Una academia de inglés para personas adultas, niños y empresas de toda Latinoamérica.",
};

export default function Globalingua() {
  return <GlobalinguaContent />;
}
